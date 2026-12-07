import { recordLatency } from './latency'
import type {
  ApiErrorBody,
  CreateTaskInput,
  ListTasksParams,
  RequestMeta,
  Task,
  UpdateTaskInput,
} from './types'
import { ApiError } from './types'

const baseUrl = (import.meta.env.VITE_API_URL as string | undefined) ?? '/api'

type FetchResult<T> = { data: T; meta: RequestMeta }

async function request<T>(
  path: string,
  init?: RequestInit,
): Promise<FetchResult<T>> {
  const url = `${baseUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`
  const started = performance.now()

  const response = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  })

  const durationMs = performance.now() - started
  recordLatency(durationMs)

  let body: unknown = null
  const text = await response.text()
  if (text) {
    try {
      body = JSON.parse(text) as unknown
    } catch {
      body = text
    }
  }

  if (!response.ok) {
    const message =
      typeof body === 'object' &&
      body !== null &&
      'error' in body &&
      typeof (body as ApiErrorBody).error === 'string'
        ? (body as ApiErrorBody).error
        : `Ошибка HTTP ${response.status}`
    throw new ApiError(response.status, message)
  }

  return { data: body as T, meta: { durationMs } }
}

export async function healthCheck(): Promise<FetchResult<string>> {
  return request<string>('/', { method: 'GET' })
}

export async function listTasks(
  params: ListTasksParams = {},
): Promise<FetchResult<Task[]>> {
  const search = new URLSearchParams()
  if (params.search) {
    search.set('search', params.search)
  }
  if (params.sort) {
    search.set('sort', params.sort)
  }
  const query = search.toString()
  return request<Task[]>(`/tasks${query ? `?${query}` : ''}`, { method: 'GET' })
}

export async function createTask(
  input: CreateTaskInput,
): Promise<FetchResult<Task>> {
  return request<Task>('/tasks', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

export async function updateTask(
  input: UpdateTaskInput,
): Promise<FetchResult<Task>> {
  return request<Task>('/tasks', {
    method: 'PUT',
    body: JSON.stringify(input),
  })
}