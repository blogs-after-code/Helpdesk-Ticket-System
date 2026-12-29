import ProtectedRoute from './components/ProtectedRoute.jsx'
import AdminUsersPage from './pages/AdminUsersPage.jsx'
import AuthPage from './pages/AuthPage.jsx'
import { protectedRoutes } from './protectedRoutes.js'

function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  const route = protectedRoutes.find(item => item.path === path)
  if (route) {
    return (
      <ProtectedRoute route={route}>
        {currentUser => route.path === '/admin/users' ? (
          <AdminUsersPage currentUser={currentUser} />
        ) : (
          <section className="mt-6 space-y-2" aria-labelledby="page-heading">
            <h1 id="page-heading" className="text-3xl font-semibold text-(--text-h)">{route.label}</h1>
            <p>This page is still being built.</p>
          </section>
        )}
      </ProtectedRoute>
    )
  }

  const next = new URLSearchParams(window.location.search).get('next')
  const returnTo = protectedRoutes.find(item => item.path === next)?.path
  return <AuthPage isSignup={path === '/signup'} returnTo={returnTo} />
}

export default App
