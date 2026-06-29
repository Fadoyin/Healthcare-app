import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { dataApi } from '../../api/client'
import { AppShell } from '../../components/layout/AppShell'
import { Icon } from '../../components/ui/Icon'
import { DEFAULT_PROVIDER_AVATAR } from '../../constants/assets'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { DataState } from '../../components/ui/DataState'
import { LIVE_POLL_MS, useAsyncData } from '../../hooks/useAsyncData'
import { formatActivityTimestamp } from '../../utils/date'

export function ActivityLogPage() {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')
  const { data, loading, error, reload } = useAsyncData(
    () => dataApi.activityLogs(),
    [],
    { pollInterval: LIVE_POLL_MS },
  )
  const activityLogs = data?.logs ?? []
  const stats = data?.stats

  const navItems = isAdmin
    ? [
        { to: '/admin', label: 'Facilities', icon: 'domain' },
        { to: '/admin/shifts', label: 'Shifts', icon: 'event_note' },
        { to: '/admin/medication', label: 'Medication', icon: 'medical_services' },
        { to: '/admin/activity', label: 'Activity', icon: 'history_edu' },
        { to: '/admin/staff', label: 'Directory', icon: 'person_search' },
      ]
    : [
        { to: '/clinician', label: 'Dashboard', icon: 'dashboard' },
        { to: '/clinician/shifts', label: 'Shifts', icon: 'calendar_today' },
        { to: '/clinician/patients', label: 'Patients', icon: 'personal_injury' },
        { to: '/clinician/logs', label: 'Logs', icon: 'history_edu' },
        { to: '/clinician/profile', label: 'Profile', icon: 'account_circle' },
      ]

  return (
    <AppShell
      brand={isAdmin ? 'CareCommand' : 'CareFlow'}
      navItems={navItems}
      onThemeToggle={toggleTheme}
      theme={theme}
    >
      <div className="mb-8">
        <p className="text-label-md uppercase tracking-wider text-secondary">Compliance</p>
        <h2 className="text-headline-lg font-bold">Clinical Audit Log</h2>
      </div>

      <DataState loading={loading} error={error} onRetry={reload}>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="clinical-card p-6">
          <Icon name="verified_user" className="text-secondary" />
          <p className="mt-4 text-label-md text-on-surface-variant">System Integrity</p>
          <p className="text-headline-md font-bold text-secondary">{stats?.integrity ?? 100}%</p>
        </div>
        <div className="clinical-card p-6">
          <Icon name="history_edu" className="text-primary" />
          <p className="mt-4 text-label-md text-on-surface-variant">Active Logs (24h)</p>
          <p className="text-headline-md font-bold">{stats?.last24h ?? 0}</p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <div className="flex flex-1 items-center rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2">
          <Icon name="search" className="mr-2 text-on-surface-variant" />
          <input placeholder="Search audit entries..." className="flex-1 bg-transparent text-body-md focus:outline-none" />
        </div>
        <select className="rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2 text-body-md">
          <option>All Types</option>
          <option>Clinical</option>
          <option>System</option>
          <option>Admin</option>
        </select>
      </div>

      <div className="clinical-card overflow-hidden">
        <table className="w-full text-left text-body-md">
          <thead className="border-b border-outline-variant bg-surface-container-low text-label-md text-on-surface-variant">
            <tr>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Action</th>
              <th className="px-6 py-4">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {activityLogs.map((log) => (
              <tr key={log.id} className="hover:bg-surface-container-lowest">
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-2 py-0.5 text-label-sm ${
                      log.severity === 'error'
                        ? 'bg-error-container text-on-error-container'
                        : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    {log.type}
                  </span>
                </td>
                <td className="px-6 py-4">{log.user}</td>
                <td className="px-6 py-4">{log.action}</td>
                <td className="px-6 py-4 font-mono text-label-md">{formatActivityTimestamp(log.timestamp)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </DataState>
    </AppShell>
  )
}

export function HolidayManagementPage() {
  const { theme, toggleTheme } = useTheme()
  const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1)
  const { data, loading, error, reload } = useAsyncData(
    () => dataApi.leaveRequests(),
    [],
    { pollInterval: LIVE_POLL_MS },
  )
  const requests = data?.requests ?? []

  return (
    <AppShell
      brand="CareFlow"
      navItems={[
        { to: '/clinician', label: 'Dashboard', icon: 'dashboard' },
        { to: '/clinician/shifts', label: 'Shifts', icon: 'calendar_today' },
        { to: '/clinician/holidays', label: 'Holiday', icon: 'beach_access' },
        { to: '/clinician/logs', label: 'Logs', icon: 'history_edu' },
        { to: '/clinician/profile', label: 'Profile', icon: 'account_circle' },
      ]}
      onThemeToggle={toggleTheme}
      theme={theme}
    >
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-headline-lg font-bold">Holiday Management</h2>
          <p className="text-body-md text-on-surface-variant">Track leave balance and requests</p>
        </div>
        <button type="button" className="rounded-lg bg-primary px-4 py-2 text-label-md text-on-primary">
          Request Leave
        </button>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-primary p-6 text-on-primary">
          <p className="text-label-md opacity-80">Leave Balance</p>
          <p className="text-headline-lg font-bold">18 days</p>
          <p className="mt-1 text-body-sm opacity-80">Annual allowance remaining</p>
        </div>
        <div className="clinical-card p-6">
          <p className="text-label-md text-on-surface-variant">Next Approved Break</p>
          <p className="text-headline-md font-bold">Dec 23–27</p>
          <p className="text-body-sm text-secondary">Annual Leave · Approved</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="clinical-card p-6">
          <h3 className="mb-4 text-headline-sm font-semibold">November 2024</h3>
          <div className="grid grid-cols-7 gap-1 text-center text-label-sm">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={`${d}-${i}`} className="py-2 font-semibold text-on-surface-variant">
                {d}
              </div>
            ))}
            {calendarDays.map((day) => (
              <button
                key={day}
                type="button"
                className={`rounded-lg py-2 transition-colors hover:bg-surface-container-low ${
                  [23, 24, 25, 26, 27].includes(day) ? 'bg-secondary-container text-on-secondary-container' : ''
                } ${day === 15 ? 'ring-2 ring-primary' : ''}`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="clinical-card p-6">
          <h3 className="mb-4 text-headline-sm font-semibold">My Requests</h3>
          <DataState loading={loading} error={error} onRetry={reload}>
          <div className="space-y-3">
            {requests.map((req) => (
              <div key={req.id} className="flex items-center justify-between rounded-lg border border-outline-variant p-4">
                <div>
                  <p className="font-medium">{req.dates}</p>
                  <p className="text-body-sm text-on-surface-variant">{req.type}</p>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-label-sm ${
                    req.status === 'Approved'
                      ? 'bg-secondary-container/30 text-secondary'
                      : req.status === 'Pending'
                        ? 'bg-primary/10 text-primary'
                        : 'bg-error-container text-on-error-container'
                  }`}
                >
                  {req.status}
                </span>
              </div>
            ))}
          </div>
          </DataState>
        </div>
      </div>
    </AppShell>
  )
}

export function UserProfilePage() {
  const { theme, toggleTheme, setTheme } = useTheme()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [portal, setPortal] = useState<'clinician' | 'admin'>('clinician')

  const handleSignOut = async () => {
    await logout()
    navigate('/login')
  }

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
      onThemeToggle={toggleTheme}
      theme={theme}
    >
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 h-24 w-24 overflow-hidden rounded-full border-4 border-primary-container">
            <img src={user?.avatar ?? DEFAULT_PROVIDER_AVATAR} alt="" className="h-full w-full object-cover" />
          </div>
          <h2 className="text-headline-md font-bold">{user?.name ?? 'User'}</h2>
          <p className="text-body-md text-on-surface-variant">{user?.title ?? 'CareFlow'}</p>
        </div>

        <div className="mb-6 clinical-card p-6">
          <h3 className="mb-4 text-headline-sm font-semibold">Access Portal</h3>
          <div className="flex gap-2 rounded-lg bg-surface-container-low p-1">
            {(['clinician', 'admin'] as const).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setPortal(role)}
                className={`flex-1 rounded-md py-2 text-label-md capitalize transition-colors ${
                  portal === role ? 'bg-primary text-on-primary' : 'text-on-surface-variant'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {[
          { title: 'Personal Information', fields: ['Email', 'Phone', 'Employee ID'] },
          { title: 'Security Settings', fields: ['Change Password', 'Two-Factor Auth', 'Session Timeout'] },
          { title: 'Notification Preferences', fields: ['Shift Alerts', 'Patient Updates', 'System Notices'] },
        ].map((section) => (
          <div key={section.title} className="mb-4 clinical-card p-6">
            <h3 className="mb-4 text-headline-sm font-semibold">{section.title}</h3>
            <div className="space-y-3">
              {section.fields.map((field) => (
                <div key={field} className="flex items-center justify-between rounded-lg bg-surface-container-low px-4 py-3">
                  <span className="text-body-md">{field}</span>
                  <Icon name="chevron_right" className="text-on-surface-variant" />
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="mb-4 clinical-card p-6">
          <h3 className="mb-4 text-headline-sm font-semibold">Appearance</h3>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`flex-1 rounded-lg border py-2 text-label-md ${theme === 'light' ? 'border-primary bg-primary/10 text-primary' : 'border-outline-variant'}`}
            >
              Light
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`flex-1 rounded-lg border py-2 text-label-md ${theme === 'dark' ? 'border-primary bg-primary/10 text-primary' : 'border-outline-variant'}`}
            >
              Dark
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void handleSignOut()}
          className="w-full rounded-lg border border-error py-3 text-label-md text-error hover:bg-error-container/20"
        >
          Sign Out
        </button>
      </div>
    </AppShell>
  )
}
