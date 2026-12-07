import { type FormEvent, useState } from 'react'

type TaskFormProps = {
  onSubmit: (title: string) => void
  isPending: boolean
  error: string | null
}

export function TaskForm({ onSubmit, isPending, error }: TaskFormProps) {
  const [title, setTitle] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed || isPending) return
    onSubmit(trimmed)
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Новая задача — Enter для добавления"
          disabled={isPending}
          className="min-w-0 flex-1 rounded-xl border border-border bg-black/25 px-4 py-3 text-sm outline-none transition placeholder:text-muted focus:border-accent/50 focus:ring-2 focus:ring-accent/20 disabled:opacity-50"
          maxLength={500}
        />
        <button
          type="submit"
          disabled={isPending || !title.trim()}
          className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-surface transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isPending ? '…' : 'Добавить'}
        </button>
      </div>
      {error && (
        <p className="mt-2 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}