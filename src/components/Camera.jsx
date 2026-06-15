import React, { useRef, useCallback, useEffect, useState } from 'react'
import Webcam from 'react-webcam'
import { useHandDetection } from '../hooks/useHandDetection'

const FACING_MODE_USER = 'user'

function Camera({ onFingerCount, onCameraStart, onCameraError }) {
  const webcamRef = useRef(null)
  const [cameraReady, setCameraReady] = useState(false)
  const [loadError, setLoadError] = useState(null)
  const { fingerCount, isModelLoaded, overlayRef } = useHandDetection(webcamRef)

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

  return (
    <div className="relative">
      <div className="relative rounded-xl overflow-hidden bg-black/50 shadow-2xl border border-white/10">
        {/* Webcam feed - mirrored for natural feel */}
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
          style={{ transform: 'scaleX(-1)' }}
        />

        {/* Overlay canvas for hand landmarks */}
        <canvas
          ref={overlayRef}
          className="absolute top-0 left-0 w-full h-full pointer-events-none z-10"
          style={{ transform: 'scaleX(-1)' }}
        />
      </div>

      {/* Model loading status */}
      <div className="mt-4 flex items-center justify-center gap-2 text-sm">
        {!isModelLoaded ? (
          <div className="flex items-center gap-2 text-yellow-400">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <span>Loading hand detection model... (one-time download)</span>
          </div>
        ) : cameraReady ? (
          <span className="text-green-400 flex items-center gap-1">
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Model loaded and camera active
          </span>
        ) : (
          <span className="text-blue-400">Waiting for camera...</span>
        )}
      </div>

      {/* Error display */}
      {loadError && (
        <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
          <p className="text-red-400 text-sm">{loadError}</p>
        </div>
      )}
    </div>
  )
}

export default Camera
