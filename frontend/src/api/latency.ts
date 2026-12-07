const HISTORY_SIZE = 10

type Listener = (state: LatencyState) => void

export type LatencyState = {
  lastMs: number | null
  averageMs: number | null
  samples: number
}

const emptyState: LatencyState = {
  lastMs: null,
  averageMs: null,
  samples: 0,
}

let history: number[] = []
let cachedSnapshot: LatencyState = emptyState
const listeners = new Set<Listener>()

function computeSnapshot(): LatencyState {
  if (history.length === 0) {
    return emptyState
  }

  const lastMs = history[history.length - 1]!
  const averageMs = Math.round(
    history.reduce((a, b) => a + b, 0) / history.length,
  )

  return {
    lastMs,
    averageMs,
    samples: history.length,
  }
}

function notify() {
  cachedSnapshot = computeSnapshot()
  for (const listener of listeners) {
    listener(cachedSnapshot)
  }
}

export function recordLatency(durationMs: number) {
  history = [...history, Math.round(durationMs)].slice(-HISTORY_SIZE)
  notify()
}

export function getLatencyState(): LatencyState {
  return cachedSnapshot
}

export function subscribeLatency(listener: Listener): () => void {
  listeners.add(listener)
  listener(cachedSnapshot)
  return () => listeners.delete(listener)
}