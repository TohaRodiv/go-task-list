import type { Task } from '../api/types'
import { TaskItem } from './TaskItem'

type TaskListProps = {
  tasks: Task[]
  onUpdate: (task: Task) => void
  isUpdating: boolean
  isLoading: boolean
  isError: boolean
  errorMessage: string | null
}

export function TaskList({
  tasks,
  onUpdate,
  isUpdating,
  isLoading,
  isError,
  errorMessage,
}: TaskListProps) {
  if (isLoading) {
    return (
      <p className="px-4 py-8 text-center text-sm text-muted">
        Загрузка списка…
      </p>
    )
  }

  if (isError) {
    return (
      <p className="px-4 py-8 text-center text-sm text-danger" role="alert">
        {errorMessage ?? 'Не удалось загрузить задачи'}
      </p>
    )
  }

  if (tasks.length === 0) {
    return (
      <p className="px-4 py-12 text-center text-sm text-muted">
        Задач пока нет — добавьте первую выше.
      </p>
    )
  }

  return (
    <ul className="divide-y divide-border/40">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdate={(t) =>
            onUpdate({
              id: t.id,
              title: t.title,
              completed: t.completed,
            })
          }
          disabled={isUpdating}
        />
      ))}
    </ul>
  )
}