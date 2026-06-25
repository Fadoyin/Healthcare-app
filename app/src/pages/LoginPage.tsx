import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Icon } from '../components/ui/Icon'
import { homePathForRole, useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import type { UserRole } from '../api/types'

const demoAccounts = [
  { role: 'admin' as const, email: 'admin@carecommand.com', password: 'admin123', label: 'Admin' },
  { role: 'clinician' as const, email: 'clinician@careflow.com', password: 'clinician123', label: 'Clinician' },
  { role: 'patient' as const, email: 'patient@careflow.com', password: 'patient123', label: 'Patient' },
]

export function LoginPage() {
  const { login, user } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const preferredRole = params.get('role') as UserRole | null

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const from = (location.state as { from?: string } | null)?.from

  if (user) {
    return <Navigate to={from ?? homePathForRole(user.role)} replace />
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      const loggedIn = await login(email, password)
      navigate(from ?? homePathForRole(loggedIn.role), { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setSubmitting(false)
    }
  }

  const fillDemo = (account: (typeof demoAccounts)[number]) => {
    setEmail(account.email)
    setPassword(account.password)
    setError(null)
  }

  return (
    <div className="min-h-dvh bg-background">
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-2 text-primary">
          <Icon name="arrow_back" />
          <span className="text-label-md">Back to home</span>
        </Link>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-full border border-outline-variant p-2 text-on-surface-variant hover:bg-surface-container-low"
          aria-label="Toggle theme"
        >
          <Icon name={theme === 'dark' ? 'light_mode' : 'dark_mode'} />
        </button>
      </header>

      <main className="mx-auto grid max-w-[1440px] gap-12 px-6 pb-16 lg:grid-cols-2">
        <section className="flex flex-col justify-center">
          <p className="text-label-md uppercase tracking-wider text-secondary">Secure Access</p>
          <h1 className="mt-2 text-headline-lg font-bold text-on-surface">Sign in to CareCommand</h1>
          <p className="mt-3 max-w-md text-body-md text-on-surface-variant">
            Role-based authentication for admin operations, clinical workflows, and patient self-service.
          </p>

          <div className="mt-8 space-y-3">
            <p className="text-label-md text-on-surface-variant">Demo accounts — click to autofill</p>
            <div className="flex flex-wrap gap-2">
              {demoAccounts.map((account) => (
                <button
                  key={account.role}
                  type="button"
                  onClick={() => fillDemo(account)}
                  className={`rounded-full border px-4 py-2 text-label-md transition-colors ${
                    preferredRole === account.role || email === account.email
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-outline-variant hover:bg-surface-container-low'
                  }`}
                >
                  {account.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="clinical-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="text-label-md text-on-surface-variant">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-body-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
                placeholder="you@carecommand.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="text-label-md text-on-surface-variant">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-body-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="rounded-lg border border-error/30 bg-error-container/30 px-4 py-3 text-body-sm text-on-error-container">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-primary py-3 text-label-md font-semibold text-on-primary transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </section>
      </main>
    </div>
  )
}
