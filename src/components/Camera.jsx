import React, { useRef, useCallback, useEffect, useState } from 'react'
import Webcam from 'react-webcam'
import { useHandDetection } from '../hooks/useHandDetection'

const FACING_MODE_USER = 'user'

function Camera({ onFingerCount, onCameraStart, onCameraError, onPerf, maxHands = 1, fpsLimit = 0, device = 'GPU' }) {
  const webcamRef = useRef(null)
  const [cameraReady, setCameraReady] = useState(false)
  const [loadError, setLoadError] = useState(null)
  const { fingerCount, isModelLoaded, activeDevice, overlayRef, perf } = useHandDetection(webcamRef, maxHands, fpsLimit, device)

  useEffect(() => { onPerf?.(perf) }, [perf, onPerf])

  // Report finger count up to parent
  useEffect(() => {
    if (onFingerCount && fingerCount !== undefined) {
      onFingerCount(fingerCount)
    }
  }, [fingerCount, onFingerCount])

  const handleUserMedia = useCallback(() => {
    setCameraReady(true)
    if (onCameraStart) {
      onCameraStart()
    }
  }, [onCameraStart])

  const handleUserMediaError = useCallback((error) => {
    console.error('Camera error:', error)
    const errorMsg = 'Camera access denied. Please allow camera access and refresh the page.'
    setLoadError(errorMsg)
    if (onCameraError) {
      onCameraError(errorMsg)
    }
  }, [onCameraError])

  const status = loadError
    ? loadError
    : !isModelLoaded
      ? 'Loading hand model (first run downloads it)...'
      : cameraReady
        ? `Running on ${activeDevice}${activeDevice !== device ? ` (${device} not available)` : ''}`
        : 'Waiting for camera...'

  return (
    <section>
      <div className="relative rounded overflow-hidden bg-neutral-900 border border-neutral-800">
        <Webcam
          ref={webcamRef}
          audio={false}
          mirrored={true}
          screenshotFormat="image/jpeg"
          videoConstraints={{
            facingMode: FACING_MODE_USER,
            width: { ideal: 640 },
            height: { ideal: 480 }
          }}
          onUserMedia={handleUserMedia}
          onUserMediaError={handleUserMediaError}
          className="w-full h-auto block"
        />
        {/* Mirrored to match the mirrored video */}
        <canvas
          ref={overlayRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ transform: 'scaleX(-1)' }}
        />
      </div>
      <p role="status" className={`mt-2 text-sm ${loadError ? 'text-red-400' : 'text-neutral-500'}`}>
        {status}
      </p>
    </section>
  )
}

export default Camera
