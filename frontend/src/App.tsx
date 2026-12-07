import { useState } from 'react'
import type { ListTasksParams, SortDirection, Task } from './api/types'
import { Layout } from './components/Layout'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { TaskToolbar } from './components/TaskToolbar'
import { useDebouncedValue } from './hooks/useDebouncedValue'
import {
  useCreateTask,
  useTasksList,
  useUpdateTask,
} from './hooks/useTasks'

export default function App() {
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortDirection>('')
  const debouncedSearch = useDebouncedValue(search, 300)

  const params: ListTasksParams = {
    search: debouncedSearch || undefined,
    sort: sort || undefined,
  }

  const listQuery = useTasksList(params)
  const createMutation = useCreateTask(params)
  const updateMutation = useUpdateTask(params)

  function handleCreate(title: string) {
    createMutation.mutate(title)
  }

  function handleUpdate(task: Task) {
    updateMutation.mutate({
      id: task.id,
      title: task.title,
      completed: task.completed,
    })
  }

  const createError =
    createMutation.isError && createMutation.error instanceof Error
      ? createMutation.error.message
      : null

  const listError =
    listQuery.isError && listQuery.error instanceof Error
      ? listQuery.error.message
      : null

  return (
    <Layout>
      <section className="glass-panel overflow-hidden p-4 sm:p-6">
        <TaskForm
          onSubmit={handleCreate}
          isPending={createMutation.isPending}
          error={createError}
        />
        <TaskToolbar
          search={search}
          onSearchChange={setSearch}
          sort={sort}
          onSortChange={setSort}
          isFetching={listQuery.isFetching && !listQuery.isLoading}
        />
        <TaskList
          tasks={listQuery.data ?? []}
          onUpdate={handleUpdate}
          isUpdating={updateMutation.isPending}
          isLoading={listQuery.isLoading}
          isError={listQuery.isError}
          errorMessage={listError}
        />
      </section>
    </Layout>
  )
}