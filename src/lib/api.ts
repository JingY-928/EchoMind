type ParsedResponse<T> = {
  data: T | null
  text: string
}

export class ApiError extends Error {
  status: number
  responseText: string

  constructor(message: string, status: number, responseText: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.responseText = responseText
  }
}

async function parseResponse<T>(response: Response): Promise<ParsedResponse<T>> {
  const text = await response.text()
  if (!text) return { data: null, text }

  try {
    return { data: JSON.parse(text) as T, text }
  } catch {
    return { data: null, text }
  }
}

export function getApiUrl(path: string) {
  const explicitBaseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined
  const apiBaseUrl = explicitBaseUrl ?? ''

  if (!apiBaseUrl) return path
  return new URL(path, apiBaseUrl).toString()
}

export async function apiFetchJson<T>(path: string, init?: RequestInit) {
  const url = getApiUrl(path)
  const response = await fetch(url, init)
  const { data, text } = await parseResponse<T | { error?: string }>(response)

  if (!response.ok) {
    const apiMessage =
      data && typeof data === 'object' && 'error' in data && data.error
        ? data.error
        : `API request failed with ${response.status}.`

    throw new ApiError(apiMessage, response.status, text)
  }

  if (!data) {
    throw new ApiError('The API response was empty or not valid JSON.', response.status, text)
  }

  return data as T
}
