const unavailable = 'Could not reach the helpdesk service. Try again shortly.'

export async function requestApi(path, options) {
  return fetch(path, options).catch(() => {
    throw new Error(unavailable)
  })
}

export async function checkResponse(response) {
  if (response.ok) return
  const body = await response.json().catch(() => null)
  throw Object.assign(new Error(body?.error?.message || unavailable), { status: response.status })
}
