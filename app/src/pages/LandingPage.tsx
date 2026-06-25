import { Link } from 'react-router-dom'
import { Icon } from '../components/ui/Icon'
import { homePathForRole, useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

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
            <Link
              to="/login"
              className="rounded-lg border border-primary px-4 py-2 text-label-md text-primary hover:bg-primary/5"
            >
              Sign in
            </Link>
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
            Sign in with role-based access to admin operations, clinical workflows, and patient
            self-service — backed by a live API.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-3">
          {portals.map((portal) => (
            <Link
              key={portal.id}
              to={isAuthenticated ? homePathForRole(user!.role) : `/login?role=${portal.role}`}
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
                {isAuthenticated ? 'Open portal' : 'Sign in to enter'}
                <Icon name="arrow_forward" size={16} />
              </span>
            </Link>
          ))}
        </div>

        {!isAuthenticated && (
          <section className="mt-10 clinical-card p-6">
            <h3 className="text-headline-sm font-semibold">Demo credentials</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {[
                { role: 'Admin', email: 'admin@carecommand.com', password: 'admin123' },
                { role: 'Clinician', email: 'clinician@careflow.com', password: 'clinician123' },
                { role: 'Patient', email: 'patient@careflow.com', password: 'patient123' },
              ].map((account) => (
                <div key={account.email} className="rounded-lg bg-surface-container-low p-4 text-body-sm">
                  <p className="font-semibold text-on-surface">{account.role}</p>
                  <p className="mt-1 text-on-surface-variant">{account.email}</p>
                  <p className="font-mono text-label-sm">{account.password}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-16 grid gap-4 md:grid-cols-4">
          {[
            { label: 'Facilities', value: '18', icon: 'domain' },
            { label: 'Active Staff', value: '2,847', icon: 'groups' },
            { label: 'Patients Today', value: '412', icon: 'personal_injury' },
            { label: 'System Uptime', value: '99.9%', icon: 'check_circle' },
          ].map((stat) => (
            <div key={stat.label} className="clinical-card p-6">
              <Icon name={stat.icon} className="text-primary" />
              <p className="mt-4 text-label-md text-on-surface-variant">{stat.label}</p>
              <p className="text-headline-md font-bold text-on-surface">{stat.value}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
