import { checkResponse, requestApi } from './request.js'

export async function submitAuth(action, fields) {
  const response = await requestApi(`/api/auth/${action}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(fields),
  })
  await checkResponse(response)
}

export async function getCurrentUser(signal) {
  const response = await requestApi('/api/auth/me', { cache: 'no-store', signal })
  if (response.status === 401) return null
  await checkResponse(response)

  const body = await response.json().catch(() => null)
  const user = body?.user ?? body
  if (typeof user?.role !== 'string') {
    throw new Error('Could not verify your account. Try again shortly.')
  }
  return user
}
