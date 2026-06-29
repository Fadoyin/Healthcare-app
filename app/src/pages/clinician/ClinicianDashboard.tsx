import { Link } from 'react-router-dom'
import { dataApi } from '../../api/client'
import { AppShell } from '../../components/layout/AppShell'
import { Icon } from '../../components/ui/Icon'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { DataState } from '../../components/ui/DataState'
import { LIVE_POLL_MS, useAsyncData } from '../../hooks/useAsyncData'
import { formatTodayHeading } from '../../utils/date'

function WeeklyHoursFooter({ hours }: { hours: number }) {
  const progress = Math.min((hours / 40) * 100, 100)
  return (
    <div className="rounded-xl bg-surface-container-low p-4">
      <div className="mb-1 text-label-sm uppercase text-on-surface-variant">Your Stats</div>
      <div className="flex items-end justify-between">
        <span className="text-headline-sm font-bold text-primary">{hours}h</span>
        <span className="text-label-sm text-on-surface-variant">this week</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-outline-variant">
        <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}

export function ClinicianDashboard() {
  const { theme, toggleTheme } = useTheme()
  const { user } = useAuth()
  const { data, loading, error, reload } = useAsyncData(
    () => dataApi.clinicianDashboard(),
    [],
    { pollInterval: LIVE_POLL_MS },
  )
  const clinicianPatients = data?.patients ?? []
  const stats = data?.stats ?? []
  const weeklyHours = data?.weeklyHours ?? 0

  return (
    <AppShell
      brand="CareFlow"
      navItems={[
        { to: '/clinician', label: 'Dashboard', icon: 'dashboard' },
        { to: '/clinician/shifts', label: 'Shifts', icon: 'calendar_today' },
        { to: '/clinician/patients', label: 'Patients', icon: 'personal_injury' },
        { to: '/clinician/logs', label: 'Logs', icon: 'history_edu' },
        { to: '/clinician/profile', label: 'Profile', icon: 'account_circle' },
      ]}
      sidebarFooter={<WeeklyHoursFooter hours={weeklyHours} />}
      onThemeToggle={toggleTheme}
      theme={theme}
    >
      <DataState loading={loading} error={error} onRetry={reload}>
      <section className="mb-8">
        <p className="text-label-md uppercase tracking-wider text-secondary">Good morning</p>
        <h2 className="text-headline-lg font-bold">{user?.name ?? 'Clinician'}</h2>
        <p className="text-body-md text-on-surface-variant">{user?.title ?? 'CareFlow'} · {formatTodayHeading()}</p>
      </section>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="clinical-card p-6">
            <Icon name={stat.icon} className="text-primary" />
            <p className="mt-4 text-label-md text-on-surface-variant">{stat.label}</p>
            <p className="text-headline-md font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="clinical-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-headline-sm font-semibold">Patient Census</h3>
            <Link to="/clinician/patients" className="text-label-md text-primary hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {clinicianPatients.map((patient) => (
              <Link
                key={patient.id}
                to="/clinician/patients"
                className="flex items-center justify-between rounded-lg border border-outline-variant p-4 transition-colors hover:bg-surface-container-low"
              >
                <div>
                  <p className="font-medium">{patient.name}</p>
                  <p className="text-body-sm text-on-surface-variant">Room {patient.room}</p>
                </div>
                <div className="text-right">
                  <span
                    className={`rounded-full px-2 py-0.5 text-label-sm ${
                      patient.status === 'Critical'
                        ? 'bg-error-container text-on-error-container'
                        : 'bg-secondary-container/30 text-secondary'
                    }`}
                  >
                    {patient.status}
                  </span>
                  <p className="mt-1 text-label-sm text-on-surface-variant">{patient.medsDue} meds due</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="clinical-card p-6">
          <h3 className="mb-4 text-headline-sm font-semibold">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: 'calendar_today', label: 'Book Shift', to: '/clinician/shifts' },
              { icon: 'medication', label: 'Administer Meds', to: '/clinician/patients' },
              { icon: 'beach_access', label: 'Request Leave', to: '/clinician/holidays' },
              { icon: 'history_edu', label: 'Audit Log', to: '/clinician/logs' },
            ].map((action) => (
              <Link
                key={action.label}
                to={action.to}
                className="flex flex-col items-center rounded-xl bg-surface-container-low p-4 transition-colors hover:bg-secondary-container"
              >
                <Icon name={action.icon} className="mb-2 text-primary" />
                <span className="text-center text-label-sm">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
      </DataState>
    </AppShell>
  )
}
