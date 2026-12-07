import { useEffect, useState } from 'react'
import type { Task } from '../api/types'

type TaskItemProps = {
  task: Task
  onUpdate: (task: Task) => void
  disabled: boolean
}

export function TaskItem({ task, onUpdate, disabled }: TaskItemProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)

  useEffect(() => {
    if (!editing) {
      setDraft(task.title)
    }
  }, [task.title, editing])

  function commitTitle() {
    const trimmed = draft.trim()
    setEditing(false)
    if (!trimmed || trimmed === task.title) {
      setDraft(task.title)
      return
    }
    onUpdate({ ...task, title: trimmed })
  }

  return (
    <li
      className={`group flex items-start gap-3 border-b border-border/60 px-4 py-3 transition last:border-b-0 hover:bg-white/[0.02] ${
        task.completed ? 'opacity-70' : ''
      }`}
    >
      <input
        type="checkbox"
        checked={task.completed}
        disabled={disabled}
        onChange={() =>
          onUpdate({ ...task, completed: !task.completed })
        }
        className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-border accent-[var(--color-accent)] disabled:cursor-not-allowed"
        aria-label={task.completed ? 'Снять выполнение' : 'Отметить выполненной'}
      />
      <div className="min-w-0 flex-1">
        {editing ? (
          <input
            type="text"
            value={draft}
            autoFocus
            disabled={disabled}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitTitle}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitTitle()
              if (e.key === 'Escape') {
                setDraft(task.title)
                setEditing(false)
              }
            }}
            className="w-full rounded-lg border border-accent/40 bg-black/30 px-2 py-1 text-sm outline-none"
          />
        ) : (
          <button
            type="button"
            disabled={disabled}
            onClick={() => setEditing(true)}
            className={`w-full text-left text-sm transition hover:text-accent disabled:cursor-not-allowed ${
              task.completed ? 'line-through text-muted' : ''
            }`}
          >
            <span className="text-xs text-muted/80">#{task.id}</span>{' '}
            {task.title}
          </button>
        )}
      </div>
    </li>
  )
}