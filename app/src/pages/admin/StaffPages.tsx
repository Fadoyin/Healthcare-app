import { dataApi } from '../../api/client'
import { AppShell } from '../../components/layout/AppShell'
import { Icon } from '../../components/ui/Icon'
import { useTheme } from '../../context/ThemeContext'
import { DataState } from '../../components/ui/DataState'
import { LIVE_POLL_MS, useAsyncData } from '../../hooks/useAsyncData'

export function StaffDirectoryPage() {
  const { theme, toggleTheme } = useTheme()
  const { data, loading, error, reload } = useAsyncData(
    () => dataApi.staff(),
    [],
    { pollInterval: LIVE_POLL_MS },
  )
  const staffMembers = data?.staff ?? []
  const stats = data?.stats

  return (
    <AppShell
      brand="Clinical Admin Portal"
      navItems={[
        { to: '/admin', label: 'Dashboard', icon: 'dashboard' },
        { to: '/admin/staff', label: 'Staff Directory', icon: 'badge' },
        { to: '/admin/facility/northside', label: 'Facility Settings', icon: 'settings' },
        { to: '/admin', label: 'Regional Maps', icon: 'map' },
        { to: '/admin/analytics', label: 'Occupancy Trends', icon: 'analytics' },
      ]}
      onThemeToggle={toggleTheme}
      theme={theme}
    >
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-headline-lg font-bold">Staff Directory</h2>
          <p className="text-body-md text-on-surface-variant">Manage credentials and assignments</p>
        </div>
        <button type="button" className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-label-md text-on-primary">
          <Icon name="person_add" size={18} />
          Add Staff Member
        </button>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: 'Active Staff', value: String(stats?.activeStaff ?? '—'), icon: 'groups' },
          { label: 'On Call', value: String(stats?.onCall ?? '—'), icon: 'call' },
          { label: 'Pending Creds', value: String(stats?.pendingCredentials ?? '—'), icon: 'pending_actions' },
          { label: 'Staff Ratio', value: stats?.staffRatio ?? '—', icon: 'balance' },
        ].map((stat) => (
          <div key={stat.label} className="clinical-card p-4">
            <Icon name={stat.icon} className="text-primary" />
            <p className="mt-2 text-label-md text-on-surface-variant">{stat.label}</p>
            <p className="text-headline-sm font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <div className="flex flex-1 items-center rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2">
          <Icon name="search" className="mr-2 text-on-surface-variant" />
          <input placeholder="Search staff..." className="flex-1 bg-transparent text-body-md focus:outline-none" />
        </div>
        <select className="rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2 text-body-md">
          <option>All Departments</option>
          <option>ICU</option>
          <option>ER</option>
        </select>
      </div>

      <DataState loading={loading} error={error} onRetry={reload}>
      <div className="clinical-card overflow-hidden">
        <table className="w-full text-left text-body-md">
          <thead className="border-b border-outline-variant bg-surface-container-low text-label-md text-on-surface-variant">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Department</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Credentials</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {staffMembers.map((member) => (
              <tr key={member.id} className="hover:bg-surface-container-lowest">
                <td className="px-6 py-4 font-medium">{member.name}</td>
                <td className="px-6 py-4">{member.role}</td>
                <td className="px-6 py-4">{member.dept}</td>
                <td className="px-6 py-4">
                  <span className="rounded-full bg-secondary-container/30 px-2 py-0.5 text-label-sm text-secondary">
                    {member.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-2 py-0.5 text-label-sm ${
                      member.credentials === 'Pending'
                        ? 'bg-error-container text-on-error-container'
                        : 'bg-secondary-container/30 text-secondary'
                    }`}
                  >
                    {member.credentials}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </DataState>
    </AppShell>
  )
}

export function StaffingAnalyticsPage() {
  const { theme, toggleTheme } = useTheme()
  const { data, loading, error, reload } = useAsyncData(
    () => dataApi.analytics(),
    [],
    { pollInterval: LIVE_POLL_MS },
  )
  const monthlyOccupancy = data?.monthlyOccupancy ?? []
  const monthLabels = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']

  return (
    <AppShell
      brand="Clinical Admin Portal"
      navItems={[
        { to: '/admin', label: 'Dashboard', icon: 'dashboard' },
        { to: '/admin/staff', label: 'Staff Directory', icon: 'badge' },
        { to: '/admin/facility/northside', label: 'Facility Settings', icon: 'settings' },
        { to: '/admin', label: 'Regional Maps', icon: 'map' },
        { to: '/admin/analytics', label: 'Occupancy Trends', icon: 'analytics' },
      ]}
      onThemeToggle={toggleTheme}
      theme={theme}
    >
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-label-md uppercase tracking-wider text-secondary">Analytics</p>
          <h2 className="text-headline-lg font-bold">Occupancy Trends</h2>
        </div>
        <div className="flex gap-3">
          <button type="button" className="rounded-lg border border-outline px-4 py-2 text-label-md">
            Filters
          </button>
          <button type="button" className="rounded-lg bg-primary px-4 py-2 text-label-md text-on-primary">
            Export
          </button>
        </div>
      </div>

      <DataState loading={loading} error={error} onRetry={reload}>
      <div className="bento-grid">
        <div className="col-span-12 rounded-xl border border-outline-variant bg-surface-container-lowest p-6 md:col-span-8">
          <h3 className="mb-6 text-headline-sm font-semibold">Staffing Load Analysis</h3>
          <div className="flex h-64 items-end justify-around gap-2 border-b border-outline-variant pb-4">
            {(monthlyOccupancy.length > 0 ? monthlyOccupancy : [0]).map((value, index) => (
              <div key={index} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t bg-primary/80" style={{ height: `${Math.max(value * 2, 8)}px` }} />
                <span className="text-label-sm text-on-surface-variant">
                  {monthLabels[index % monthLabels.length]}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-12 flex flex-col gap-4 md:col-span-4">
          {[
            { label: 'Avg Occupancy', value: data?.avgOccupancy ?? '—' },
            { label: 'Peak Load', value: data?.peakLoad ?? '—' },
            { label: 'Total Shifts', value: data?.openShifts30d ?? '—' },
          ].map((stat) => (
            <div key={stat.label} className="clinical-card p-6">
              <p className="text-label-md text-on-surface-variant">{stat.label}</p>
              <p className="text-headline-md font-bold">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
      </DataState>
    </AppShell>
  )
}
