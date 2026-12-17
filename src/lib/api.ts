export interface ApiUser {
  id: number
  name: string
  email: string
  email_verified: boolean
}

export interface ApiCompany {
  id: number
  name: string
}

export interface ApiGame {
  id: number
  status: string
  started_at: string
}

export interface SessionResponse {
  authenticated: boolean
  user?: ApiUser
  company?: ApiCompany | null
}

export interface GameResponse {
  company: ApiCompany | null
  game: ApiGame | null
}

export interface BackendVersion {
  laravel?: string
  version?: string
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly errors?: Record<string, string[]>,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

const apiOrigin = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

async function getCsrfToken(): Promise<string> {
  const response = await fetch(`${apiOrigin}/api/auth/csrf-token`, {
    credentials: 'include',
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) throw new ApiError('Impossible de sécuriser la session.', response.status)

  const payload = (await response.json()) as { token: string }
  return payload.token
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const method = (init.method || 'GET').toUpperCase()
  const headers = new Headers(init.headers)
  headers.set('Accept', 'application/json')

  if (init.body) headers.set('Content-Type', 'application/json')
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    headers.set('X-CSRF-TOKEN', await getCsrfToken())
  }

  const response = await fetch(`${apiOrigin}/api/${path.replace(/^\//, '')}`, {
    ...init,
    credentials: 'include',
    headers,
  })

  const payload = response.status === 204 ? undefined : await response.json().catch(() => undefined)

  if (!response.ok) {
    const message = typeof payload?.message === 'string'
      ? payload.message
      : `La requête a échoué (${response.status}).`
    throw new ApiError(message, response.status, payload?.errors)
  }

  return payload as T
}

export function getBackendVersion(signal?: AbortSignal): Promise<BackendVersion> {
  return request('version', { signal })
}

export function getSession(): Promise<SessionResponse> {
  return request('auth/me')
}

export function registerAccount(input: {
  name: string
  email: string
  company_name: string
  password: string
  password_confirmation: string
}): Promise<{ user: ApiUser; company: ApiCompany; email_verification_required: boolean }> {
  return request('auth/register', { method: 'POST', body: JSON.stringify(input) })
}

export function login(input: { email: string; password: string }): Promise<{ user: ApiUser }> {
  return request('auth/login', { method: 'POST', body: JSON.stringify(input) })
}

export function logout(): Promise<{ authenticated: boolean }> {
  return request('auth/logout', { method: 'POST' })
}

export function resendVerification(): Promise<{ email_verification_required: boolean }> {
  return request('auth/verification-notifications', { method: 'POST' })
}

export function getGame(): Promise<GameResponse> {
  return request('games')
}

export function startGame(): Promise<{ game: ApiGame }> {
  return request('games', { method: 'POST' })
}
