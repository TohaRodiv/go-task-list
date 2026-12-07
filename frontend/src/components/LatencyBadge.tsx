import { useSyncExternalStore } from 'react'
import { getLatencyState, subscribeLatency } from '../api/latency'

function subscribe(onStoreChange: () => void) {
  return subscribeLatency(() => onStoreChange())
}

function getSnapshot() {
  return getLatencyState()
}

export function LatencyBadge() {
  const { lastMs, averageMs, samples } = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getSnapshot,
  )

  if (samples === 0) {
    return (
      <span className="text-sm text-muted">Ожидание первого запроса…</span>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
      <span>
        <span className="text-muted">Последний ответ:</span>{' '}
        <span className="font-semibold tabular-nums text-accent">
          {lastMs} ms
        </span>
      </span>
      {averageMs !== null && samples > 1 && (
        <span>
          <span className="text-muted">Среднее ({samples}):</span>{' '}
          <span className="font-medium tabular-nums text-accent-dim">
            {averageMs} ms
          </span>
        </span>
      )}
    </div>
  )
}