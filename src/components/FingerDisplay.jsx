import React from 'react'

function FingerDisplay({ fingerCount, maxHands = 1 }) {
  const hasHand = fingerCount !== null

  return (
    <section className="border border-neutral-800 rounded p-6">
      <p className="text-xs uppercase tracking-widest text-neutral-500">Fingers</p>
      <p className={`font-mono text-9xl leading-none my-4 tabular-nums ${hasHand ? 'text-amber-400' : 'text-neutral-700'}`}>
        {hasHand ? fingerCount : '–'}
      </p>
      <div className="flex gap-1" aria-hidden="true">
        {Array.from({ length: maxHands * 5 }, (_, i) => (
          <div key={i} className={`h-1 flex-1 ${hasHand && i < fingerCount ? 'bg-amber-400' : 'bg-neutral-800'}`} />
        ))}
      </div>
      <p className="text-sm text-neutral-500 mt-6">
        {hasHand ? 'Hold steady for a stable count.' : `Hold ${maxHands === 1 ? 'one hand' : 'both hands'} up to the camera in good light.`}
      </p>
    </section>
  )
}

export default FingerDisplay
