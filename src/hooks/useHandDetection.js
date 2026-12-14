import { useEffect, useRef, useState } from 'react'
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision'
import { countFingers } from '../utils/fingerCounter'
import { drawHand, clearCanvas } from '../utils/drawingUtils'

// Must match the pinned @mediapipe/tasks-vision version in package.json
const WASM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0/wasm'
const MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task'

/**
 * Hand detection with MediaPipe HandLandmarker.
 * @param {Object} videoRef - ref to a react-webcam instance
 * @param {number} maxHands - 1 or 2
 * @param {number} fpsLimit - max detections per second, 0 = unlimited
 * @param {'GPU'|'CPU'} device - where the model runs
 */
export function useHandDetection(videoRef, maxHands = 1, fpsLimit = 0, device = 'GPU') {
  const [fingerCount, setFingerCount] = useState(null)
  const [isModelLoaded, setIsModelLoaded] = useState(false)
  const [activeDevice, setActiveDevice] = useState(null)
  const [perf, setPerf] = useState({ fps: 0, msPerFrame: 0 })
  const overlayRef = useRef(null)
  const landmarkerRef = useRef(null)
  const countThrottleRef = useRef(false)
  const perfRef = useRef([]) // [{ t, ms }] for recent detections
  const lastRunRef = useRef(0)
  const settingsRef = useRef({ maxHands, fpsLimit })
  settingsRef.current = { maxHands, fpsLimit }

  // (Re)create the model whenever the device changes
  useEffect(() => {
    let cancelled = false
    setIsModelLoaded(false)

    async function load() {
      const files = await FilesetResolver.forVisionTasks(WASM_URL)
      const create = (delegate) => HandLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: MODEL_URL, delegate },
        runningMode: 'VIDEO',
        numHands: settingsRef.current.maxHands,
      })
      let landmarker, used = device
      try {
        landmarker = await create(device)
      } catch (err) {
        if (device !== 'GPU') throw err
        console.warn('GPU unavailable, falling back to CPU:', err)
        landmarker = await create('CPU')
        used = 'CPU'
      }
      if (cancelled) return landmarker.close()
      landmarkerRef.current = landmarker
      setActiveDevice(used)
      setIsModelLoaded(true)
    }

    load().catch((err) => console.error('Failed to load hand model:', err))

    return () => {
      cancelled = true
      landmarkerRef.current?.close()
      landmarkerRef.current = null
    }
  }, [device])

  useEffect(() => {
    landmarkerRef.current?.setOptions({ numHands: maxHands })
  }, [maxHands, isModelLoaded])

  // Rolling 1 s window, published 4x a second so the numbers move without flickering
  useEffect(() => {
    const id = setInterval(() => {
      const cutoff = performance.now() - 1000
      const recent = (perfRef.current = perfRef.current.filter((p) => p.t > cutoff))
      const busy = recent.reduce((sum, p) => sum + p.ms, 0)
      setPerf({ fps: recent.length, msPerFrame: recent.length ? busy / recent.length : 0 })
    }, 250)
    return () => clearInterval(id)
  }, [])

  // Frame loop
  useEffect(() => {
    if (!isModelLoaded) return
    let raf

    function tick() {
      raf = requestAnimationFrame(tick)
      const video = videoRef.current?.video
      const landmarker = landmarkerRef.current
      const canvas = overlayRef.current
      if (!video || !landmarker || !canvas || video.readyState < 2) return

      const now = performance.now()
      const { fpsLimit } = settingsRef.current
      // 5 ms slack so display-refresh jitter doesn't drop e.g. 30 fps to 20
      if (fpsLimit && now - lastRunRef.current < 1000 / fpsLimit - 5) return
      lastRunRef.current = now

      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
      }

      let result
      try {
        result = landmarker.detectForVideo(video, now)
      } catch {
        return
      }
      perfRef.current.push({ t: now, ms: performance.now() - now })

      const ctx = canvas.getContext('2d')
      clearCanvas(ctx, canvas.width, canvas.height)
      const found = result.landmarks
      if (!found.length) {
        setFingerCount(null)
        return
      }
      found.forEach((h) => drawHand(ctx, h, canvas.width, canvas.height))

      if (!countThrottleRef.current) {
        countThrottleRef.current = true
        // countFingers was written for the old API's labels, which are swapped for an unmirrored camera
        const labels = found.map((_, i) => (result.handedness[i]?.[0]?.categoryName === 'Left' ? 'Right' : 'Left'))
        setFingerCount(found.reduce((sum, h, i) => sum + countFingers(h, labels[i]), 0))
        setTimeout(() => { countThrottleRef.current = false }, 100)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [isModelLoaded, videoRef])

  return { fingerCount, isModelLoaded, activeDevice, perf, overlayRef }
}

export default useHandDetection
