import { Link, useParams } from 'react-router-dom'
import { dataApi } from '../../api/client'
import { AppShell } from '../../components/layout/AppShell'
import { Icon } from '../../components/ui/Icon'
import { useTheme } from '../../context/ThemeContext'
import { DataState } from '../../components/ui/DataState'
import { LIVE_POLL_MS, useAsyncData } from '../../hooks/useAsyncData'

export function FacilityDetailPage() {
  const { id } = useParams()
  const { theme, toggleTheme } = useTheme()
  const { data, loading, error, reload } = useAsyncData(
    () => dataApi.facility(id ?? ''),
    [id],
    { pollInterval: LIVE_POLL_MS },
  )
  const facility = data?.facility

  if (!loading && !facility && !error) {
    return (
      <AppShell
        brand="Clinical Admin Portal"
        navItems={[
          { to: '/admin', label: 'Dashboard', icon: 'dashboard' },
          { to: '/admin/staff', label: 'Staff Directory', icon: 'badge' },
        ]}
        onThemeToggle={toggleTheme}
        theme={theme}
      >
        <p className="text-body-md text-on-surface-variant">Facility not found.</p>
      </AppShell>
    )
  }

  if (!facility) {
    return (
      <AppShell
        brand="Clinical Admin Portal"
        navItems={[{ to: '/admin', label: 'Dashboard', icon: 'dashboard' }]}
        onThemeToggle={toggleTheme}
        theme={theme}
      >
        <DataState loading={loading} error={error} onRetry={reload} />
      </AppShell>
    )
  }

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
      <DataState loading={loading} error={error} onRetry={reload}>
      <nav className="mb-4 flex items-center gap-2 text-body-sm text-on-surface-variant">
        <Link to="/admin" className="hover:text-primary">
          Facilities
        </Link>
        <Icon name="chevron_right" size={16} />
        <span className="text-on-surface">{facility.name}</span>
      </nav>

      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-headline-lg font-bold">{facility.name}</h2>
          <p className="text-body-md text-on-surface-variant">{facility.location}</p>
        </div>
        <div className="flex gap-3">
          <button type="button" className="rounded-lg border border-outline px-4 py-2 text-label-md">
            Export Report
          </button>
          <Link
            to="/admin/facility/northside/settings"
            className="rounded-lg bg-primary px-4 py-2 text-label-md text-on-primary"
          >
            Facility Settings
          </Link>
        </div>
      </div>

      <div className="mb-8 grid gap-4 md:grid-cols-3">
        {[
          { label: 'Total Beds', value: '248', sub: '92% occupied' },
          { label: 'ICU Capacity', value: '32', sub: '28 in use' },
          { label: 'ER Wait Time', value: '18 min', sub: 'Within target' },
        ].map((stat) => (
          <div key={stat.label} className="clinical-card p-6">
            <p className="text-label-md text-on-surface-variant">{stat.label}</p>
            <p className="text-headline-md font-bold">{stat.value}</p>
            <p className="text-body-sm text-secondary">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="clinical-card overflow-hidden lg:col-span-2">
          <div className="border-b border-outline-variant px-6 py-4">
            <h3 className="text-headline-sm font-semibold">Department Status</h3>
          </div>
          <table className="w-full text-left text-body-md">
            <thead className="bg-surface-container-low text-label-md text-on-surface-variant">
              <tr>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3">Staff</th>
                <th className="px-6 py-3">Occupancy</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {[
                ['Emergency', '24/28', '88%', 'Normal'],
                ['ICU', '18/20', '94%', 'High'],
                ['Surgery', '12/16', '72%', 'Normal'],
                ['Pediatrics', '8/10', '65%', 'Normal'],
              ].map(([dept, staff, occ, status]) => (
                <tr key={dept} className="hover:bg-surface-container-lowest">
                  <td className="px-6 py-4 font-medium">{dept}</td>
                  <td className="px-6 py-4">{staff}</td>
                  <td className="px-6 py-4">{occ}</td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full px-2 py-0.5 text-label-sm ${status === 'High' ? 'bg-error-container text-on-error-container' : 'bg-secondary-container/30 text-secondary'}`}>
                      {status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-6">
          <div className="clinical-card p-6">
            <h3 className="mb-4 text-headline-sm font-semibold">Critical Alerts</h3>
            <div className="space-y-3">
              <div className="rounded-lg border-l-4 border-error bg-error-container/20 p-3">
                <p className="text-body-md font-medium">Wing B staffing below threshold</p>
                <p className="text-body-sm text-on-surface-variant">Requires 2 additional RNs</p>
              </div>
              <div className="rounded-lg border-l-4 border-primary bg-primary/10 p-3">
                <p className="text-body-md font-medium">Equipment maintenance due</p>
                <p className="text-body-sm text-on-surface-variant">MRI Unit 2 — scheduled tomorrow</p>
              </div>
            </div>
          </div>

          <div className="clinical-card p-6">
            <h3 className="mb-4 text-headline-sm font-semibold">Active Staff</h3>
            <ul className="space-y-3">
              {['Dr. Sarah Jenkins — Pediatrics', 'James Porter — ICU', 'Maria Santos — ER'].map((staff) => (
                <li key={staff} className="flex items-center gap-3 text-body-md">
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                  {staff}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      </DataState>
    </AppShell>
  )
}

export function FacilitySettingsPage() {
  const { theme, toggleTheme } = useTheme()

  return (
    <AppShell
      brand="Clinical Admin Portal"
      navItems={[
        { to: '/admin', label: 'Dashboard', icon: 'dashboard' },
        { to: '/admin/staff', label: 'Staff Directory', icon: 'badge' },
        { to: '/admin/facility/northside/settings', label: 'Facility Settings', icon: 'settings' },
        { to: '/admin', label: 'Regional Maps', icon: 'map' },
        { to: '/admin/analytics', label: 'Occupancy Trends', icon: 'analytics' },
      ]}
      onThemeToggle={toggleTheme}
      theme={theme}
    >
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-headline-lg font-bold">Facility Settings</h2>
          <p className="text-body-md text-on-surface-variant">Northside Medical Center</p>
        </div>
        <div className="flex gap-3">
          <button type="button" className="rounded-lg border border-outline px-4 py-2 text-label-md">
            Discard
          </button>
          <button type="button" className="rounded-lg bg-primary px-4 py-2 text-label-md text-on-primary">
            Save Changes
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="clinical-card p-6">
          <h3 className="mb-4 text-headline-sm font-semibold">Basic Information</h3>
          <div className="space-y-4">
            {[
              ['Facility Name', 'Northside Medical Center'],
              ['Address', '1200 North Medical Drive, Chicago, IL'],
              ['Phone', '(312) 555-0198'],
              ['License ID', 'IL-HCF-4829'],
            ].map(([label, value]) => (
              <div key={label}>
                <label className="text-label-md text-on-surface-variant">{label}</label>
                <input
                  defaultValue={value}
                  className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2 text-body-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="clinical-card p-6">
          <h3 className="mb-4 text-headline-sm font-semibold">Emergency Protocol</h3>
          <div className="grid grid-cols-2 gap-3">
            {['Code Blue', 'Mass Casualty', 'Evacuation', 'Lockdown'].map((protocol) => (
              <button
                key={protocol}
                type="button"
                className="rounded-lg border border-outline-variant bg-surface-container-low p-4 text-label-md hover:border-primary hover:bg-primary/5"
              >
                <Icon name="emergency" className="mb-2 text-error" />
                {protocol}
              </button>
            ))}
          </div>
        </div>

        <div className="clinical-card p-6 lg:col-span-2">
          <h3 className="mb-4 text-headline-sm font-semibold">Department Structure</h3>
          <div className="flex flex-wrap gap-2">
            {['Emergency', 'ICU', 'Surgery', 'Pediatrics', 'Radiology', 'Laboratory', 'Pharmacy'].map((dept) => (
              <span key={dept} className="rounded-full bg-surface-container-high px-4 py-2 text-label-md">
                {dept}
              </span>
            ))}
            <button type="button" className="rounded-full border border-dashed border-outline px-4 py-2 text-label-md text-primary">
              + Add Department
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
