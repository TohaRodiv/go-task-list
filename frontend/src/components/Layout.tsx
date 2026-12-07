import type { ReactNode } from 'react'
import { useHealth } from '../hooks/useHealth'
import { LatencyBadge } from './LatencyBadge'

type LayoutProps = {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const health = useHealth()

  const online = health.isSuccess && health.data === 'Ok'
  const offline = health.isError || (health.isSuccess && health.data !== 'Ok')

  return (
    <div className="mx-auto flex min-h-dvh max-w-2xl flex-col px-4 py-8 sm:px-6">
      <header className="mb-8 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-accent">
              Powered by Go
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Задачи
            </h1>
            <p className="mt-2 max-w-md text-sm text-muted">
              Минимальный REST на Go — отклик измеряем в миллисекундах.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void health.refetch()}
            className="flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs font-medium transition hover:border-accent/40"
            title={
              health.isFetching
                ? 'Проверка API…'
                : online
                  ? 'Go API отвечает'
                  : 'API недоступен'
            }
          >
            <span
              className={`h-2 w-2 rounded-full ${
                health.isFetching
                  ? 'animate-pulse bg-amber-400'
                  : online
                    ? 'bg-accent shadow-[0_0_8px_var(--color-accent)]'
                    : 'bg-danger'
              }`}
            />
            {health.isFetching
              ? 'Проверка…'
              : online
                ? 'Go API online'
                : offline
                  ? 'Go API offline'
                  : '…'}
          </button>
        </div>
        <LatencyBadge />
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-10 text-center text-xs text-muted">
        Данные в памяти сервера — при перезапуске Go список обнулится.
      </footer>
    </div>
  )
}