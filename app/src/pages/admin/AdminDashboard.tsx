import { Link } from 'react-router-dom'
import { dataApi } from '../../api/client'
import { AppShell } from '../../components/layout/AppShell'
import { Icon } from '../../components/ui/Icon'
import { MAP_IMAGE } from '../../constants/assets'
import { useTheme } from '../../context/ThemeContext'
import { DataState } from '../../components/ui/DataState'
import { LIVE_POLL_MS, useAsyncData } from '../../hooks/useAsyncData'

export function AdminDashboard() {
  const { theme, toggleTheme } = useTheme()
  const { data, loading, error, reload } = useAsyncData(
    () => dataApi.adminDashboard(),
    [],
    { pollInterval: LIVE_POLL_MS },
  )

  const metrics = data?.metrics ?? []
  const urgentActions = data?.urgentActions ?? []
  const facilities = data?.facilities ?? []
  const criticalCount = urgentActions.filter((action) => action.severity === 'critical').length

  return (
    <AppShell
      brand="CareCommand"
      navItems={[
        { to: '/admin', label: 'Facilities', icon: 'domain' },
        { to: '/admin/shifts', label: 'Shifts', icon: 'event_note' },
        { to: '/admin/medication', label: 'Medication', icon: 'medical_services' },
        { to: '/admin/activity', label: 'Activity', icon: 'history_edu' },
        { to: '/admin/staff', label: 'Directory', icon: 'person_search' },
      ]}
      navLinks={[
        { label: 'Dashboard', to: '/admin' },
        { label: 'Reports', to: '/admin/analytics' },
        { label: 'Directory', to: '/admin/staff' },
      ]}
      onThemeToggle={toggleTheme}
      theme={theme}
    >
      <DataState loading={loading} error={error} onRetry={reload}>
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-1 text-label-md uppercase tracking-wider text-secondary">Global Overview</p>
          <h2 className="text-headline-lg font-bold text-on-surface">Regional Facility Performance</h2>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-outline px-4 py-2 text-label-md hover:bg-surface-container"
          >
            <Icon name="filter_list" size={18} />
            Filter
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-label-md text-on-primary hover:opacity-90"
          >
            <Icon name="add" size={18} />
            New Report
          </button>
        </div>
      </div>

      <div className="bento-grid">
        <div className="col-span-12 bento-grid md:col-span-8">
          {metrics.map((metric) => {
            const iconBg =
              metric.tone === 'error'
                ? 'bg-error/10'
                : metric.tone === 'secondary'
                  ? 'bg-secondary/10'
                  : 'bg-primary/10'
            const iconColor =
              metric.tone === 'error' ? 'text-error' : metric.tone === 'secondary' ? 'text-secondary' : 'text-primary'

            return (
            <div
              key={metric.label}
              className="col-span-12 flex flex-col justify-between rounded-xl border border-outline-variant bg-surface-container-lowest p-6 sm:col-span-4"
            >
              <div className="flex items-start justify-between">
                <div className={`rounded-lg p-2 ${iconBg}`}>
                  <Icon name={metric.icon} className={iconColor} />
                </div>
                <span
                  className={`text-label-md ${
                    metric.tone === 'error' ? 'text-error' : 'text-secondary'
                  }`}
                >
                  {metric.change}
                </span>
              </div>
              <div>
                <p className="mt-4 text-label-md text-on-surface-variant">{metric.label}</p>
                <h3 className="text-headline-md font-semibold text-on-surface">{metric.value}</h3>
              </div>
            </div>
            )
          })}

          <div className="relative col-span-12 min-h-[400px] overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest">
            <div className="absolute left-4 top-4 z-10 flex gap-2">
              <button type="button" className="rounded-full bg-primary px-4 py-1.5 text-label-sm text-on-primary">
                Map View
              </button>
              <button
                type="button"
                className="rounded-full bg-surface-container-high px-4 py-1.5 text-label-sm text-on-surface-variant"
              >
                List View
              </button>
            </div>
            <div className="relative h-full min-h-[400px] bg-surface-container">
              <img src={MAP_IMAGE} alt="Regional facility map" className="h-full w-full object-cover" />
              <div className="absolute left-1/3 top-1/4 h-4 w-4 animate-pulse rounded-full border-2 border-white bg-primary" />
              <div className="absolute left-2/3 top-1/2 h-4 w-4 rounded-full border-2 border-white bg-secondary" />
              <div className="absolute left-1/2 top-2/3 h-4 w-4 rounded-full border-2 border-white bg-error" />
            </div>
          </div>
        </div>

        <div className="col-span-12 flex flex-col gap-6 md:col-span-4">
          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-headline-sm font-semibold">Urgent Actions</h3>
              <span className="rounded bg-error-container px-2 py-0.5 text-label-sm text-on-error-container">
                {criticalCount} Critical
              </span>
            </div>
            <div className="space-y-4">
              {urgentActions.map((action) => (
                <div
                  key={action.id}
                  className={`flex cursor-pointer gap-4 rounded-lg border-l-4 p-3 transition-colors hover:bg-surface-container-low ${
                    action.severity === 'critical' ? 'border-error' : 'border-primary'
                  }`}
                >
                  <Icon
                    name={action.icon}
                    className={action.severity === 'critical' ? 'text-error' : 'text-primary'}
                  />
                  <div>
                    <p className="text-body-md font-medium">{action.title}</p>
                    <p className="text-body-sm text-on-surface-variant">{action.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="mt-6 w-full rounded-lg border border-primary/20 py-2 text-center text-label-md text-primary hover:bg-primary/5"
            >
              View All Tasks
            </button>
          </div>

          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6">
            <h3 className="mb-6 text-headline-sm font-semibold">Quick Links</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: 'settings', label: 'Facility Settings', to: '/admin/facility' },
                { icon: 'badge', label: 'Staff Directory', to: '/admin/staff' },
                { icon: 'analytics', label: 'Reporting', to: '/admin/analytics' },
                { icon: 'security', label: 'Access Logs', to: '/admin/activity' },
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="group flex flex-col items-center justify-center rounded-xl bg-surface-container-low p-4 transition-all hover:bg-secondary-container"
                >
                  <Icon name={link.icon} className="mb-2 text-on-surface-variant group-hover:text-on-secondary-container" />
                  <span className="text-center text-label-sm text-on-surface-variant group-hover:text-on-secondary-container">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-primary p-6 text-on-primary">
            <div className="mb-4 flex items-start justify-between">
              <Icon name="check_circle" />
              <Icon name="info" className="text-on-primary/50" />
            </div>
            <h4 className="mb-1 text-headline-sm font-semibold">
              {criticalCount === 0 ? 'All Systems Normal' : 'Attention Required'}
            </h4>
            <p className="text-body-sm text-on-primary/80">
              {criticalCount === 0
                ? 'No critical alerts. Dashboard metrics refresh every 5 seconds from live data.'
                : `${criticalCount} critical item(s) need review. Data syncs every 5 seconds.`}
            </p>
          </div>
        </div>

        <div className="col-span-12 mt-6 overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest">
          <div className="flex items-center justify-between border-b border-outline-variant px-6 py-4">
            <h3 className="text-headline-sm font-semibold">Facility Summary</h3>
            <div className="flex items-center rounded-lg bg-surface-container px-3 py-1">
              <Icon name="search" className="mr-2 text-on-surface-variant" size={18} />
              <input
                className="w-48 border-none bg-transparent text-label-md focus:ring-0"
                placeholder="Search facilities..."
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b border-outline-variant bg-surface-container-low text-label-md text-on-surface-variant">
                <tr>
                  <th className="px-6 py-4 font-semibold">Facility Name</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Occupancy</th>
                  <th className="px-6 py-4 font-semibold">Open Shifts</th>
                  <th className="px-6 py-4 font-semibold">Incident Rate</th>
                  <th className="px-6 py-4 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-body-md">
                {facilities.map((facility) => (
                  <tr key={facility.id} className="group cursor-pointer transition-colors hover:bg-surface-container-lowest">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container text-primary">
                          <Icon name="domain" />
                        </div>
                        <div>
                          <div className="font-medium">{facility.name}</div>
                          <div className="text-[11px] text-body-sm text-on-surface-variant">{facility.location}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1.5 font-medium text-secondary">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            facility.status === 'Active' ? 'bg-secondary' : 'bg-outline-variant'
                          }`}
                        />
                        {facility.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-surface-container-high">
                        <div className="h-full bg-primary" style={{ width: `${facility.occupancy}%` }} />
                      </div>
                      <span className="mt-1 inline-block text-label-sm">{facility.occupancy}%</span>
                    </td>
                    <td className={`px-6 py-4 font-medium ${facility.openShifts > 5 ? 'text-error' : ''}`}>
                      {facility.openShifts}
                    </td>
                    <td className="px-6 py-4">
                      <Icon
                        name={facility.incidentTrend === 'up' ? 'trending_up' : 'trending_down'}
                        className={facility.incidentTrend === 'up' ? 'text-error' : 'text-secondary'}
                        size={18}
                      />{' '}
                      {Math.abs(facility.incidentRate)}%
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link to={`/admin/facility/${facility.id}`}>
                        <Icon name="arrow_forward_ios" className="text-on-surface-variant group-hover:text-primary" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-outline-variant px-6 py-4 text-label-sm text-on-surface-variant">
            <span>Showing {facilities.length} of {facilities.length} facilities</span>
            <div className="flex gap-2">
              <button type="button" className="rounded border border-outline-variant px-3 py-1 hover:bg-surface-container">
                Previous
              </button>
              <button type="button" className="rounded border border-outline-variant px-3 py-1 hover:bg-surface-container">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
      </DataState>
    </AppShell>
  )
}
