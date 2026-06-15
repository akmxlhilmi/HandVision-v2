import React from 'react'

const FINGER_EMOJIS = {
  0: { emoji: '✊', label: 'Fist' },
  1: { emoji: '☝️', label: 'One' },
  2: { emoji: '✌️', label: 'Two' },
  3: { emoji: '🖐️', label: 'Three' },
  4: { emoji: '👍', label: 'Four' },
  5: { emoji: '👋', label: 'Five' },
}

function FingerDisplay({ fingerCount }) {
  const display = fingerCount !== null ? FINGER_EMOJIS[fingerCount] : null
  const isEmpty = fingerCount === null

  return (
    <div className="flex flex-col items-center">
      {isEmpty ? (
        <div className="text-center p-8">
          <div className="text-6xl mb-4 opacity-30">
            {'👋'}
          </div>
          <p className="text-gray-500 text-lg">
            Show your hand to the camera
          </p>
          <p className="text-gray-600 text-sm mt-2">
            Make sure your hand is clearly visible and well-lit
          </p>
        </div>
      ) : (
        <div className="flex items-center justify-center gap-8 p-4">
          {/* Large number display */}
          <div className="text-center">
            <div className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              {fingerCount}
            </div>
            <p className="text-gray-500 text-sm mt-2 uppercase tracking-wider">
              {display?.label || 'Fingers'}
            </p>
          </div>

          {/* Emoji display */}
          <div className="text-7xl md:text-8xl">
            {display?.emoji}
          </div>
        </div>
      )}

      {/* Finger count indicator bars */}
      {!isEmpty && (
        <div className="flex gap-2 mt-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`w-10 h-2 rounded-full transition-all duration-300 ${
                i < fingerCount ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gray-700/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default FingerDisplay
