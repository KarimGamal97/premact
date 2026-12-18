export interface ApiClientError {
  status: number
  message: string
  data?: unknown
}

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: Record<string, unknown> | FormData
  query?: Record<string, string | number | boolean | undefined>
  headers?: Record<string, string>
}

function normalizeApiError(error: unknown): ApiClientError {
  if (typeof error === 'object' && error !== null) {
    const record = error as Record<string, unknown>
    const status = typeof record.statusCode === 'number'
      ? record.statusCode
      : typeof record.status === 'number'
        ? record.status
        : 500
    const message = typeof record.message === 'string'
      ? record.message
      : 'An unexpected network error occurred.'
    return { status, message, data: record.data }
  }

  return {
    status: 500,
    message: error instanceof Error ? error.message : 'An unexpected error occurred.',
  }
}

export async function apiRequest<T>(url: string, options: ApiRequestOptions = {}): Promise<T> {
  try {
    return await $fetch<T>(url, {
      method: options.method ?? 'GET',
      body: options.body,
      query: options.query,
      headers: options.headers,
    })
  }
  catch (error: unknown) {
    throw normalizeApiError(error)
  }
}
