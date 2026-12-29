import { checkResponse, requestApi } from './request.js'

export async function listUsers(signal) {
  const response = await requestApi('/api/users', { cache: 'no-store', signal })
  await checkResponse(response)

  const body = await response.json().catch(() => null)
  const users = body?.users ?? body
  if (!Array.isArray(users) || users.some(user => typeof (user?.id ?? user?._id) !== 'string')) {
    throw new Error('Could not read the user list. Try again shortly.')
  }

  return users.map(user => ({
    id: user.id ?? user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  }))
}

export async function updateUserRole(id, role) {
  const response = await requestApi(`/api/users/${encodeURIComponent(id)}/role`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ role }),
  })
  await checkResponse(response)
}
