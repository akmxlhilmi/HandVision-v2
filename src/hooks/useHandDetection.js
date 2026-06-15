import { useEffect, useRef, useState, useCallback } from 'react'
import { countFingers } from '../utils/fingerCounter'
import { drawHand, clearCanvas } from '../utils/drawingUtils'

/**
 * Hook that manages hand detection using MediaPipe Hands
 * @param {Object} videoRef - React ref to video element
 * @returns {Object} { fingerCount, isModelLoaded, landmarks, handedness }
 */
export function useHandDetection(videoRef) {
  const [fingerCount, setFingerCount] = useState(null)
  const [isModelLoaded, setIsModelLoaded] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [landmarks, setLandmarks] = useState(null)
  const [handedness, setHandedness] = useState(null)
  const overlayRef = useRef(null)
  const handsRef = useRef(null)
  const animationFrameRef = useRef(null)
  const processingRef = useRef(false)

  // Load MediaPipe Hands
  useEffect(() => {
    let mounted = true

    async function loadModel() {
      try {
        const Hands = (await import('@mediapipe/hands')).Hands
        const hands = new Hands({
          locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
          }
        })

        hands.setOptions({
          maxNumHands: 1,
          modelComplexity: 1,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5
        })

        hands.onResults((results) => {
          if (!mounted) return

          const canvas = overlayRef.current
          if (!canvas) return

          const ctx = canvas.getContext('2d')

          if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const handLandmarks = results.multiHandLandmarks[0]
            const handLabel = results.multiHandedness?.[0]?.label || 'Right'

            setLandmarks(handLandmarks)
            setHandedness(handLabel)

            // Draw landmarks on canvas
            drawHand(ctx, handLandmarks, canvas.width, canvas.height)

            // Process landmarks for finger count (throttled)
            if (!processingRef.current) {
              processingRef.current = true
              const count = countFingers(handLandmarks, handLabel)
              setFingerCount(count)

              setTimeout(() => {
                processingRef.current = false
              }, 100)
            }
          } else {
            // No hand detected
            setLandmarks(null)
            setHandedness(null)
            setFingerCount(null)
            clearCanvas(ctx, canvas.width, canvas.height)
          }
        })

        handsRef.current = hands
        if (mounted) {
          setIsModelLoaded(true)
        }
      } catch (err) {
        console.error('Failed to load MediaPipe Hands:', err)
      }
    }

    loadModel()

    return () => {
      mounted = false
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      if (handsRef.current) {
        handsRef.current.close()
        handsRef.current = null
      }
    }
  }, [])

  // Process video frames
  const processFrame = useCallback(async () => {
    const video = videoRef?.current?.video
    const hands = handsRef.current
    const canvas = overlayRef.current

    if (!video || !hands || !canvas) {
      animationFrameRef.current = requestAnimationFrame(processFrame)
      return
    }

    // Ensure canvas matches video dimensions
    if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
    }

    if (video.readyState >= 2) {
      try {
        await hands.send({ image: video })
      } catch (err) {
        // Ignore processing errors - likely just frame rate throttling
      }
    }

    animationFrameRef.current = requestAnimationFrame(processFrame)
  }, [videoRef])

  // Start/stop processing based on model load state
  useEffect(() => {
    if (isModelLoaded && videoRef?.current) {
      animationFrameRef.current = requestAnimationFrame(processFrame)
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }
    }
  }, [isModelLoaded, videoRef, processFrame])

  return {
    fingerCount,
    isModelLoaded,
    landmarks,
    handedness,
    overlayRef
  }
}

export default useHandDetection
