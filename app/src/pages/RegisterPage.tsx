import { useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { Icon } from '../components/ui/Icon'
import { homePathForRole, useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import type { UserRole } from '../api/types'

const roleOptions: { role: UserRole; label: string; description: string; icon: string }[] = [
  {
    role: 'admin',
    label: 'Admin',
    description: 'CareCommand — facility & staff operations',
    icon: 'domain',
  },
  {
    role: 'clinician',
    label: 'Clinician',
    description: 'CareFlow — shifts, patients & medication',
    icon: 'medical_services',
  },
  {
    role: 'patient',
    label: 'Patient',
    description: 'Patient Portal — appointments & care',
    icon: 'personal_injury',
  },
]

export function RegisterPage() {
  const { register, user } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const initialRole = params.get('role') as UserRole | null

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState<UserRole>(
    initialRole && roleOptions.some((option) => option.role === initialRole) ? initialRole : 'patient',
  )
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (user) {
    return <Navigate to={homePathForRole(user.role)} replace />
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError(null)

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setSubmitting(true)
    try {
      const registered = await register(name, email, password, role)
      navigate(homePathForRole(registered.role), { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed')
    } finally {
      setSubmitting(false)
    }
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
          <p className="text-label-md uppercase tracking-wider text-secondary">Get started</p>
          <h1 className="mt-2 text-headline-lg font-bold text-on-surface">Create your account</h1>
          <p className="mt-3 max-w-md text-body-md text-on-surface-variant">
            Choose the portal that matches your role, then set up your credentials to access CareCommand.
          </p>

          <div className="mt-8 space-y-3">
            <p className="text-label-md text-on-surface-variant">Account type</p>
            <div className="grid gap-3">
              {roleOptions.map((option) => (
                <button
                  key={option.role}
                  type="button"
                  onClick={() => setRole(option.role)}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                    role === option.role
                      ? 'border-primary bg-primary/10'
                      : 'border-outline-variant hover:bg-surface-container-low'
                  }`}
                >
                  <Icon name={option.icon} className="mt-0.5 text-primary" />
                  <span>
                    <span className="block text-label-md font-semibold text-on-surface">{option.label}</span>
                    <span className="mt-1 block text-body-sm text-on-surface-variant">{option.description}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="clinical-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="text-label-md text-on-surface-variant">
                Full name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-body-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
                placeholder="Jane Smith"
              />
            </div>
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
                autoComplete="new-password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-body-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
                placeholder="At least 6 characters"
              />
            </div>
            <div>
              <label htmlFor="confirmPassword" className="text-label-md text-on-surface-variant">
                Confirm password
              </label>
              <input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-body-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
                placeholder="Repeat your password"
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
              {submitting ? 'Creating account...' : 'Create Account'}
            </button>

            <p className="text-center text-body-sm text-on-surface-variant">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-primary hover:underline">
                Sign in
              </Link>
            </p>
          </form>
        </section>
      </main>
    </div>
  )
}
