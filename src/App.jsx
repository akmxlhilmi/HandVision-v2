import React, { useState } from 'react'
import Camera from './components/Camera'
import FingerDisplay from './components/FingerDisplay'
import Usage from './components/Usage'

function Toggle({ options, value, onChange }) {
  return (
    <div className="flex border border-neutral-800 rounded text-sm">
      {options.map(([v, label]) => (
        <button
          key={v}
          type="button"
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={`flex-1 py-2 ${value === v ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-400 hover:text-neutral-100'}`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

function App() {
  const [fingerCount, setFingerCount] = useState(null)
  const [maxHands, setMaxHands] = useState(1)
  const [perf, setPerf] = useState(null)
  const [fpsLimit, setFpsLimit] = useState(0)
  const [device, setDevice] = useState('GPU')

  return (
    <div className="min-h-screen max-w-5xl mx-auto px-6 py-8">
      <header className="border-b border-neutral-800 pb-3 mb-6">
        <h1 className="text-lg font-semibold">HandVision</h1>
      </header>

      <main className="grid md:grid-cols-[2fr_1fr] gap-6 items-start">
        <Camera onFingerCount={setFingerCount} onPerf={setPerf} maxHands={maxHands} fpsLimit={fpsLimit} device={device} />
        <div className="space-y-4">
          <Toggle options={[[1, '1 hand'], [2, '2 hands']]} value={maxHands} onChange={setMaxHands} />
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Run on</p>
            <Toggle options={[['GPU', 'GPU'], ['CPU', 'CPU']]} value={device} onChange={setDevice} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2">Frame limit</p>
            <Toggle options={[[15, '15'], [30, '30'], [60, '60'], [0, 'Off']]} value={fpsLimit} onChange={setFpsLimit} />
          </div>
          <FingerDisplay fingerCount={fingerCount} maxHands={maxHands} />
          <Usage perf={perf} />
        </div>
      </main>
    </div>
  )
}

export default App
