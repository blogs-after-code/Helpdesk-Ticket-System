import { useState } from 'react'
import { submitAuth } from '../api/auth.js'

const inputClass = 'block w-full rounded-md border border-(--input-border) bg-(--bg) px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)'
const linkClass = 'font-medium text-(--accent) underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)'

export default function AuthPage({ isSignup, returnTo }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [error, setError] = useState('')

  const heading = isSignup ? 'Create an account' : 'Sign in'
  const pendingLabel = isSignup ? 'Creating account…' : 'Signing in…'
  const nextQuery = returnTo ? `?next=${encodeURIComponent(returnTo)}` : ''

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) return

    const form = event.currentTarget
    const values = new FormData(form)
    const fields = {
      email: values.get('email').trim(),
      password: values.get('password'),
    }

    if (isSignup) {
      fields.name = values.get('name').trim()
      if (!fields.name) {
        setError('Enter your name.')
        form.elements.namedItem('name').focus()
        return
      }
    }

    setError('')
    setIsSubmitting(true)
    try {
      await submitAuth(isSignup ? 'signup' : 'login', fields)
      if (!isSignup) {
        window.location.replace(returnTo ?? '/tickets')
        return
      }
      setIsComplete(true)
    } catch (error) {
      setError(error.message)
    }
    setIsSubmitting(false)
  }

  return (
    <main className="mx-auto flex min-h-svh max-w-lg items-center px-4 py-8 sm:px-6">
      <section className="w-full rounded-xl border border-(--border) bg-(--bg) p-6 sm:p-8" aria-labelledby="auth-heading">
        <header>
          <p className="text-sm font-medium text-(--accent)">Helpdesk Ticket System</p>
          <h1 id="auth-heading" className="mt-2 text-3xl font-semibold tracking-tight text-(--text-h)">{heading}</h1>
          <p className="mt-2">
            {isSignup ? 'Create an account to report and track support requests.' : 'Sign in to manage your support requests.'}
          </p>
        </header>

        <p role="status" className={isComplete ? 'mt-6 font-medium text-(--text-h)' : 'sr-only'}>
          {isComplete ? 'Your account was created. Sign in to continue.' : isSubmitting ? pendingLabel : ''}
        </p>

        {!isComplete && (
          <form method="post" onSubmit={handleSubmit} className="mt-6">
            <fieldset disabled={isSubmitting} className="space-y-4 text-(--text-h)">
              {isSignup && (
                <label className="block space-y-1.5">
                  <span className="block text-sm font-medium">Name</span>
                  <input className={inputClass} name="name" autoComplete="name" required />
                </label>
              )}
              <label className="block space-y-1.5">
                <span className="block text-sm font-medium">Email address</span>
                <input className={inputClass} type="email" name="email" autoComplete="username" required />
              </label>
              <label className="block space-y-1.5">
                <span className="block text-sm font-medium">Password</span>
                <input
                  className={inputClass}
                  type="password"
                  name="password"
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                  required
                />
              </label>
              {error && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{error}</p>}
              <button
                type="submit"
                className="w-full rounded-md bg-violet-700 px-4 py-2.5 font-medium text-white hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) disabled:cursor-wait disabled:opacity-70"
              >
                {isSubmitting ? pendingLabel : heading}
              </button>
            </fieldset>
          </form>
        )}

        {isSignup && (
          <p className="mt-6 text-sm">
            {!isComplete && 'Already have an account? '}
            <a className={linkClass} href={`/login${nextQuery}`}>Sign in</a>
          </p>
        )}
        {!isSignup && !isComplete && (
          <p className="mt-6 text-sm">
            New to the helpdesk? <a className={linkClass} href={`/signup${nextQuery}`}>Create an account</a>
          </p>
        )}
      </section>
    </main>
  )
}
