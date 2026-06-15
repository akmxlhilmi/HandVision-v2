import React, { useState, useCallback } from 'react'
import Camera from './components/Camera'
import FingerDisplay from './components/FingerDisplay'

function App() {
  const [fingerCount, setFingerCount] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState(null)
  const [cameraActive, setCameraActive] = useState(false)

  const handleFingerCount = useCallback((count, landmarks) => {
    setFingerCount(count)
  }, [])

  const handleCameraStart = useCallback(() => {
    setCameraActive(true)
    setError(null)
  }, [])

  const handleCameraError = useCallback((errorMessage) => {
    setError(errorMessage)
    setCameraActive(false)
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <header className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
          HandVision
        </h1>
        <p className="text-gray-400 text-lg">Real-time Finger Counter</p>
      </header>

      <div className="w-full max-w-4xl">
        {error && (
          <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-center">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {!cameraActive && !error && (
          <div className="mb-6 p-6 bg-blue-500/10 border border-blue-500/30 rounded-lg text-center">
            <p className="text-blue-400">
              Please allow camera access to use HandVision
            </p>
          </div>
        )}

        <Camera
          onFingerCount={handleFingerCount}
          onCameraStart={handleCameraStart}
          onCameraError={handleCameraError}
        />
      </div>

      <div className="mt-8 w-full max-w-4xl">
        <FingerDisplay fingerCount={fingerCount} />
      </div>

      <div className="mt-8 max-w-2xl text-center text-gray-400 text-sm">
        <p className="mb-2">
          <span className="font-semibold text-white">How to use:</span> Show your hand to the camera
          with 0-5 fingers raised.
        </p>
        <p>
          The app detects hands locally using MediaPipe - no data is sent to the cloud.
        </p>
      </div>
    </div>
  )
}

export default App
