import React, { useEffect, useState } from 'react'

// Browsers don't expose real per-tab CPU/GPU %, so these are the closest numbers they do give.
function gpuName() {
  const gl = document.createElement('canvas').getContext('webgl')
  const ext = gl?.getExtension('WEBGL_debug_renderer_info')
  return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'Unknown'
}

const MB = 1024 * 1024

function Usage({ perf }) {
  const [gpu] = useState(gpuName)
  const [heap, setHeap] = useState(null)

  useEffect(() => {
    if (!performance.memory) return // Chrome/Edge only
    const read = () => setHeap(performance.memory.usedJSHeapSize / MB)
    read()
    const id = setInterval(read, 250)
    return () => clearInterval(id)
  }, [])

  // Share of one second the page spent waiting on detection (CPU + GPU work)
  const load = perf ? Math.min(100, (perf.fps * perf.msPerFrame) / 10) : 0

  const rows = [
    ['CPU', perf ? `${load.toFixed(0)}% · ${perf.msPerFrame.toFixed(1)} ms/frame · ${perf.fps} fps` : '–'],
    ['RAM', heap !== null ? `${heap.toFixed(0)} MB JS heap` : 'Not available in this browser'],
    ['GPU', gpu],
  ]

  return (
    <section className="border border-neutral-800 rounded p-4 text-sm">
      <p className="text-xs uppercase tracking-widest text-neutral-500 mb-3">Usage</p>
      <dl className="grid grid-cols-[3rem_1fr] gap-y-1">
        {rows.map(([k, v]) => (
          <React.Fragment key={k}>
            <dt className="text-neutral-500">{k}</dt>
            <dd className="font-mono tabular-nums text-neutral-300 truncate" title={v}>{v}</dd>
          </React.Fragment>
        ))}
      </dl>
    </section>
  )
}

export default Usage
