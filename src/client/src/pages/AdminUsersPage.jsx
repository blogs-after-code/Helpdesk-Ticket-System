import { useEffect, useState } from 'react'
import { listUsers, updateUserRole } from '../api/users.js'

const roleLabels = { user: 'User', agent: 'Agent', admin: 'Admin' }
const focusClass = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)'
const loginPath = '/login?next=%2Fadmin%2Fusers'

function UserRoleRow({ user, isCurrentUser }) {
  const [savedRole, setSavedRole] = useState(user.role)
  const [selectedRole, setSelectedRole] = useState(user.role)
  const [saveState, setSaveState] = useState({ status: 'idle' })
  const saving = saveState.status === 'saving'

  async function saveRole(event) {
    event.preventDefault()
    if (saving || selectedRole === savedRole) return

    setSaveState({ status: 'saving' })
    try {
      await updateUserRole(user.id, selectedRole)
      if (isCurrentUser && selectedRole !== 'admin') {
        window.location.replace('/tickets')
        return
      }
      setSavedRole(selectedRole)
      setSaveState({ status: 'saved' })
    } catch (error) {
      if (error.status === 401) {
        window.location.replace(loginPath)
        return
      }
      setSaveState({ status: 'error', message: error.message })
    }
  }

  return (
    <li className="grid gap-4 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:px-5">
      <div className="min-w-0">
        <h2 className="wrap-anywhere font-semibold text-(--text-h)">{user.name}</h2>
        <p className="wrap-anywhere text-sm">{user.email}</p>
        <p className="mt-1 text-sm">Current role: <span className="font-medium text-(--text-h)">{roleLabels[savedRole]}</span></p>
      </div>
      <form method="post" onSubmit={saveRole}>
        <div className="flex flex-wrap items-end gap-2">
          <label className="block flex-1 text-sm font-medium text-(--text-h)">
            New role<span className="sr-only"> for {user.email}</span>
            <select
              className={`mt-1 block w-full min-w-24 rounded-md border border-(--input-border) bg-(--bg) px-2 py-2 ${focusClass}`}
              value={selectedRole}
              disabled={saving}
              onChange={event => {
                setSelectedRole(event.target.value)
                setSaveState({ status: 'idle' })
              }}
            >
              {Object.entries(roleLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <button
            type="submit"
            className={`rounded-md bg-violet-700 px-3 py-2 text-sm font-medium text-white enabled:hover:bg-violet-800 disabled:opacity-55 ${focusClass}`}
            disabled={saving || selectedRole === savedRole}
          >
            {saving ? 'Saving…' : 'Save role'}
          </button>
        </div>
        <p role="status" className="mt-1 text-sm">{saveState.status === 'saved' ? 'Role updated.' : ''}</p>
        {saveState.status === 'error' && <p role="alert" className="mt-1 max-w-xs text-sm text-red-700 dark:text-red-300">{saveState.message}</p>}
      </form>
    </li>
  )
}

export default function AdminUsersPage({ currentUser }) {
  const [list, setList] = useState({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const currentId = currentUser.id ?? currentUser._id

  useEffect(() => {
    const controller = new AbortController()
    listUsers(controller.signal)
      .then(users => {
        if (!controller.signal.aborted) setList({ status: 'ready', users })
      })
      .catch(error => {
        if (controller.signal.aborted) return
        if (error.status === 401) {
          window.location.replace(loginPath)
          return
        }
        setList({ status: 'error', message: error.message })
      })
    return () => controller.abort()
  }, [attempt])

  function retry() {
    setList({ status: 'loading' })
    setAttempt(previous => previous + 1)
  }

  return (
    <section className="mt-6 space-y-4" aria-labelledby="page-heading">
      <header className="space-y-1">
        <h1 id="page-heading" className="text-3xl font-semibold text-(--text-h)">Users and roles</h1>
        <p>Choose a new role for an account, then save the change.</p>
      </header>
      {list.status === 'loading' && <p role="status">Loading users…</p>}
      {list.status === 'error' && (
        <div className="space-y-2">
          <p role="alert">{list.message}</p>
          <button type="button" className={`font-medium text-(--accent) underline underline-offset-4 ${focusClass}`} onClick={retry}>
            Try again
          </button>
        </div>
      )}
      {list.status === 'ready' && (
        list.users.length === 0 ? <p>No users found.</p> : (
          <ul className="divide-y divide-(--border) rounded-xl border border-(--border) bg-(--bg)">
            {list.users.map(user => (
              <UserRoleRow key={user.id} user={user} isCurrentUser={user.id === currentId} />
            ))}
          </ul>
        )
      )}
    </section>
  )
}
