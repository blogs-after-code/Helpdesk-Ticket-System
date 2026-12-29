import { useEffect, useState } from 'react'
import { getCurrentUser } from '../api/auth.js'
import { protectedRoutes } from '../protectedRoutes.js'

const linkClass = 'rounded-sm font-medium text-(--accent) underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)'

export default function ProtectedRoute({ route, children }) {
  const [session, setSession] = useState({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    getCurrentUser(controller.signal)
      .then(user => {
        if (controller.signal.aborted) return
        if (!user) {
          window.location.replace(`/login?next=${encodeURIComponent(route.path)}`)
          return
        }
        setSession({ status: 'ready', user })
      })
      .catch(error => {
        if (!controller.signal.aborted) {
          setSession({ status: 'error', message: error.message })
        }
      })

    return () => controller.abort()
  }, [route.path, attempt])

  function retry() {
    setSession({ status: 'loading' })
    setAttempt(previous => previous + 1)
  }

  const allowed = session.status === 'ready' && route.roles.includes(session.user.role)
  const visibleRoutes = allowed
    ? protectedRoutes.filter(item => item.roles.includes(session.user.role))
    : []

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <p className="text-sm font-medium text-(--accent)">Helpdesk Ticket System</p>
      {session.status === 'loading' && <p className="mt-4" role="status">Checking your session…</p>}
      {session.status === 'error' && (
        <div className="mt-4 space-y-3">
          <p role="alert">{session.message}</p>
          <button type="button" className={linkClass} onClick={retry}>Try again</button>
        </div>
      )}
      {session.status === 'ready' && !allowed && (
        <section className="mt-4 space-y-3" aria-labelledby="access-heading">
          <h1 id="access-heading" className="text-2xl font-semibold text-(--text-h)">Access denied</h1>
          <p>Your account doesn’t have permission to view this page.</p>
          {route.path !== '/tickets' && <a className={linkClass} href="/tickets">Go to tickets</a>}
        </section>
      )}
      {allowed && (
        <>
          <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-b border-(--border) pb-4" aria-label="Helpdesk">
            {visibleRoutes.map(item => (
              <a key={item.path} className={linkClass} href={item.path} aria-current={item.path === route.path ? 'page' : undefined}>
                {item.label}
              </a>
            ))}
          </nav>
          {children(session.user)}
        </>
      )}
    </main>
  )
}
