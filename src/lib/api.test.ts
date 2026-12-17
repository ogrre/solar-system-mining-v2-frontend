import { afterEach, describe, expect, test } from 'bun:test'
import { getBackendVersion, registerAccount } from './api'

const originalFetch = globalThis.fetch
type FetchCall = { url: string; init?: RequestInit }

afterEach(() => {
  globalThis.fetch = originalFetch
})

describe('backend API client', () => {
  test('requests the backend version with session credentials', async () => {
    const calls: FetchCall[] = []
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      calls.push({ url: input.toString(), init })
      return Response.json({ version: '0.1.0' })
    }) as typeof fetch

    await expect(getBackendVersion()).resolves.toEqual({ version: '0.1.0' })
    expect(calls[0]?.url.endsWith('/api/version')).toBe(true)
    expect(calls[0]?.init?.credentials).toBe('include')
    expect(new Headers(calls[0]?.init?.headers).get('Accept')).toBe('application/json')
  })

  test('fetches a CSRF token before registering an account', async () => {
    const calls: FetchCall[] = []
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const requestUrl = input.toString()
      calls.push({ url: requestUrl, init })

      if (requestUrl.endsWith('/api/auth/csrf-token')) {
        return Response.json({ token: 'csrf-token' })
      }

      return Response.json({
        user: { id: 1, name: 'Pilot', email: 'pilot@example.test', email_verified: false },
        company: { id: 1, name: 'Orbital Works' },
        email_verification_required: true,
      })
    }) as typeof fetch

    const result = await registerAccount({
      name: 'Pilot',
      email: 'pilot@example.test',
      company_name: 'Orbital Works',
      password: 'secure-password',
      password_confirmation: 'secure-password',
    })

    expect(calls).toHaveLength(2)
    expect(new Headers(calls[1]?.init?.headers).get('X-CSRF-TOKEN')).toBe('csrf-token')
    expect(calls[1]?.init?.method).toBe('POST')
    expect(result.email_verification_required).toBe(true)
  })

  test('returns validation details as an API error', async () => {
    globalThis.fetch = (async () => Response.json({
      message: 'The email has already been taken.',
      errors: { email: ['The email has already been taken.'] },
    }, { status: 422 })) as typeof fetch

    await expect(getBackendVersion()).rejects.toMatchObject({
      name: 'ApiError',
      status: 422,
      errors: { email: ['The email has already been taken.'] },
    })
  })
})
