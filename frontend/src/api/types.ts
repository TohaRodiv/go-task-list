export type Task = {
  id: number
  title: string
  completed: boolean
}

export type SortDirection = 'asc' | 'desc' | ''

export type ListTasksParams = {
  search?: string
  sort?: SortDirection
}

export type CreateTaskInput = {
  title: string
  completed: boolean
}

export type UpdateTaskInput = {
  id: number
  title: string
  completed: boolean
}

export type ApiErrorBody = {
  error: string
}

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export type RequestMeta = {
  durationMs: number
}