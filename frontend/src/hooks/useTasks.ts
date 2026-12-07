import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { createTask, listTasks, updateTask } from '../api/client'
import type { ListTasksParams, Task } from '../api/types'

export const tasksQueryKey = (params: ListTasksParams) =>
  ['tasks', params] as const

export function useTasksList(params: ListTasksParams) {
  return useQuery({
    queryKey: tasksQueryKey(params),
    queryFn: async () => {
      const { data } = await listTasks(params)
      return data
    },
    staleTime: 5_000,
  })
}

export function useCreateTask(params: ListTasksParams) {
  const queryClient = useQueryClient()
  const key = tasksQueryKey(params)

  return useMutation({
    mutationFn: async (title: string) => {
      const { data } = await createTask({ title, completed: false })
      return data
    },
    onSuccess: (newTask) => {
      queryClient.setQueryData<Task[]>(key, (old) =>
        old ? [...old, newTask] : [newTask],
      )
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ['tasks'] })
    },
  })
}

export function useUpdateTask(params: ListTasksParams) {
  const queryClient = useQueryClient()
  const key = tasksQueryKey(params)

  return useMutation({
    mutationFn: async (input: Parameters<typeof updateTask>[0]) => {
      const { data } = await updateTask(input)
      return data
    },
    onMutate: async (input) => {
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<Task[]>(key)

      queryClient.setQueryData<Task[]>(key, (old) =>
        old?.map((t) =>
          t.id === input.id
            ? {
                ...t,
                title: input.title,
                completed: input.completed,
              }
            : t,
        ),
      )

      return { previous }
    },
    onError: (_err, _input, context) => {
      if (context?.previous) {
        queryClient.setQueryData(key, context.previous)
      }
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: key })
    },
  })
}