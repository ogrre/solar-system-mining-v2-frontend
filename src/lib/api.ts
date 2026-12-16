export interface BackendVersion {
  laravel?: string
  version?: string
}

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

export async function getBackendVersion(signal?: AbortSignal): Promise<BackendVersion> {
  const response = await fetch(`${apiBaseUrl}/api/version`, {
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Backend indisponible (${response.status})`)
  }

  return response.json() as Promise<BackendVersion>
}
