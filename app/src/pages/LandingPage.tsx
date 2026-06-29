import { Link } from 'react-router-dom'
import { dataApi } from '../api/client'
import { Icon } from '../components/ui/Icon'
import { DataState } from '../components/ui/DataState'
import { homePathForRole, useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { LIVE_POLL_MS, useAsyncData } from '../hooks/useAsyncData'

const portals = [
  {
    id: 'admin',
    title: 'CareCommand',
    subtitle: 'Regional admin & facility operations',
    icon: 'domain',
    role: 'admin' as const,
    color: 'border-primary bg-primary/5 hover:bg-primary/10',
  },
  {
    id: 'clinician',
    title: 'CareFlow',
    subtitle: 'Clinical shifts, patients & medication',
    icon: 'medical_services',
    role: 'clinician' as const,
    color: 'border-secondary bg-secondary/5 hover:bg-secondary/10',
  },
  {
    id: 'patient',
    title: 'Patient Portal',
    subtitle: 'Appointments, telehealth & providers',
    icon: 'personal_injury',
    role: 'patient' as const,
    color: 'border-tertiary bg-tertiary/5 hover:bg-tertiary/10',
  },
]

export function LandingPage() {
  const { theme, toggleTheme } = useTheme()
  const { user, isAuthenticated } = useAuth()
  const { data: stats, loading, error, reload } = useAsyncData(
    () => dataApi.publicStats(),
    [],
    { pollInterval: LIVE_POLL_MS },
  )

  return (
    <div className="min-h-dvh bg-background">
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6">
        <div>
          <p className="text-label-md uppercase tracking-wider text-secondary">Integrated Healthcare</p>
          <h1 className="text-headline-lg font-bold text-on-surface">CareCommand Platform</h1>
        </div>
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <Link
              to={homePathForRole(user!.role)}
              className="rounded-lg bg-primary px-4 py-2 text-label-md text-on-primary hover:opacity-90"
            >
              Go to dashboard
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/register"
                className="rounded-lg bg-primary px-4 py-2 text-label-md text-on-primary hover:opacity-90"
              >
                Create account
              </Link>
              <Link
                to="/login"
                className="rounded-lg border border-primary px-4 py-2 text-label-md text-primary hover:bg-primary/5"
              >
                Sign in
              </Link>
            </div>
          )}
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-outline-variant p-2 text-on-surface-variant hover:bg-surface-container-low"
            aria-label="Toggle theme"
          >
            <Icon name={theme === 'dark' ? 'light_mode' : 'dark_mode'} />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-6 pb-16 pt-8">
        <section className="mb-12 max-w-2xl">
          <h2 className="text-headline-md font-semibold text-on-surface">Choose your portal</h2>
          <p className="mt-2 text-body-md text-on-surface-variant">
            Live platform data — create an account for your role, or sign in if you already have one.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-3">
          {portals.map((portal) => (
            <Link
              key={portal.id}
              to={
                isAuthenticated
                  ? homePathForRole(user!.role)
                  : `/register?role=${portal.role}`
              }
              className={`clinical-card group flex flex-col gap-4 p-8 transition-all hover:-translate-y-1 hover:shadow-lg ${portal.color}`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-surface-container-low">
                <Icon name={portal.icon} className="text-primary text-[28px]" />
              </div>
              <div>
                <h3 className="text-headline-sm font-semibold text-on-surface">{portal.title}</h3>
                <p className="mt-1 text-body-md text-on-surface-variant">{portal.subtitle}</p>
              </div>
              <span className="mt-auto flex items-center gap-1 text-label-md text-primary">
                {isAuthenticated ? 'Open portal' : 'Create account'}
                <Icon name="arrow_forward" size={16} />
              </span>
            </Link>
          ))}
        </div>

        <DataState loading={loading} error={error} onRetry={reload}>
        <section className="mt-16 grid gap-4 md:grid-cols-4">
          {[
            { label: 'Facilities', value: String(stats?.facilities ?? '—'), icon: 'domain' },
            { label: 'Active Staff', value: String(stats?.activeStaff ?? '—'), icon: 'groups' },
            { label: 'Patients', value: String(stats?.patients ?? '—'), icon: 'personal_injury' },
            { label: 'Open Shifts', value: String(stats?.openShifts ?? '—'), icon: 'event_busy' },
          ].map((stat) => (
            <div key={stat.label} className="clinical-card p-6">
              <Icon name={stat.icon} className="text-primary" />
              <p className="mt-4 text-label-md text-on-surface-variant">{stat.label}</p>
              <p className="text-headline-md font-bold text-on-surface">{stat.value}</p>
            </div>
          ))}
        </section>
        </DataState>
      </main>
    </div>
  )
}
