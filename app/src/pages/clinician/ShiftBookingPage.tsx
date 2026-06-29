import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { dataApi } from '../../api/client'
import { AppShell } from '../../components/layout/AppShell'
import { Icon } from '../../components/ui/Icon'
import { useTheme } from '../../context/ThemeContext'
import { DataState } from '../../components/ui/DataState'
import { LIVE_POLL_MS, useAsyncData } from '../../hooks/useAsyncData'
import { formatMonthYear, getCurrentWeekDays } from '../../utils/date'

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

export function ShiftBookingPage() {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')
  const weekDays = getCurrentWeekDays()
  const today = weekDays.find((day) => day.isToday)?.date ?? weekDays[0]?.date ?? 1
  const [selectedDay, setSelectedDay] = useState(today)
  const [actionId, setActionId] = useState<string | null>(null)
  const { data, loading, error, reload } = useAsyncData(
    () => dataApi.shifts(),
    [],
    { pollInterval: LIVE_POLL_MS },
  )
  const { data: clinicianData } = useAsyncData(
    () => (isAdmin ? Promise.resolve(null) : dataApi.clinicianDashboard()),
    [isAdmin],
    { pollInterval: LIVE_POLL_MS },
  )
  const shifts = data?.shifts ?? []
  const weeklyHours = clinicianData?.weeklyHours ?? 0

  const handleBook = async (id: string) => {
    setActionId(id)
    try {
      await dataApi.bookShift(id)
      await reload()
    } finally {
      setActionId(null)
    }
  }

  const handleCancel = async (id: string) => {
    setActionId(id)
    try {
      await dataApi.cancelShift(id)
      await reload()
    } finally {
      setActionId(null)
    }
  }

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
      sidebarFooter={isAdmin ? undefined : <WeeklyHoursFooter hours={weeklyHours} />}
      onThemeToggle={toggleTheme}
      theme={theme}
    >
      <DataState loading={loading} error={error} onRetry={reload}>
      <section className="mb-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-headline-sm font-semibold">Book Shifts</h2>
          <span className="text-label-md text-on-surface-variant">{formatMonthYear()}</span>
        </div>
        <div className="hide-scrollbar flex gap-2 overflow-x-auto py-1">
          {weekDays.map((day) => (
            <button
              key={`${day.day}-${day.date}`}
              type="button"
              onClick={() => setSelectedDay(day.date)}
              className={`flex h-20 w-14 flex-shrink-0 flex-col items-center justify-center rounded-xl transition-all active:scale-95 ${
                selectedDay === day.date
                  ? 'scale-105 bg-primary text-on-primary shadow-lg'
                  : 'border border-outline-variant bg-surface-container-low'
              }`}
            >
              <span className={`text-label-sm ${selectedDay === day.date ? 'opacity-80' : 'text-on-surface-variant'}`}>
                {day.day}
              </span>
              <span className="mt-1 text-headline-sm">{day.date}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mb-6 flex flex-wrap gap-2">
        <select className="rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2 text-body-md">
          <option>All Departments</option>
          <option>ICU</option>
          <option>ER</option>
        </select>
        <select className="rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-2 text-body-md">
          <option>Shift Type</option>
          <option>Day (07:00 - 19:00)</option>
          <option>Night (19:00 - 07:00)</option>
        </select>
        <button type="button" className="flex items-center gap-1 rounded-lg bg-surface-container-high px-4 py-2 text-label-md">
          <Icon name="close" size={18} />
          Clear All
        </button>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shifts.length === 0 ? (
          <p className="col-span-full text-body-md text-on-surface-variant">No shifts available right now.</p>
        ) : (
          shifts.map((shift) => (
          <div
            key={shift.id}
            className={`relative rounded-xl border border-outline-variant bg-surface-container-lowest p-6 ${
              shift.status === 'confirmed' ? 'border-l-4 border-l-secondary' : 'border-l-4 border-l-primary'
            }`}
          >
            {shift.urgent && (
              <div className="absolute -right-1 -top-1 rounded-bl-lg bg-tertiary px-2 py-1 text-[10px] font-bold text-on-tertiary">
                URGENT
              </div>
            )}
            {shift.status === 'confirmed' && (
              <div className="absolute right-0 top-0 p-2">
                <span className="flex items-center gap-1 rounded-full bg-secondary-container px-2 py-0.5 text-label-md text-on-secondary-container">
                  <Icon name="check_circle" filled size={16} />
                  Confirmed
                </span>
              </div>
            )}
            <div className="flex items-center gap-1 text-on-surface-variant">
              <Icon name={shift.deptIcon} size={18} />
              <span className="text-label-md uppercase tracking-wider">{shift.department}</span>
            </div>
            <h3 className="mt-1 text-headline-sm font-semibold">{shift.title}</h3>
            <p className="mt-1 text-body-md text-on-surface-variant">{shift.time}</p>
            <div className="mt-4 inline-flex items-center gap-1 rounded-lg bg-surface-container-low px-2 py-1">
              <Icon name="medical_services" className="text-primary" size={18} />
              <span className="text-body-sm">{shift.role}</span>
            </div>
            <div className="mt-6 border-t border-outline-variant pt-4">
              {shift.status === 'confirmed' ? (
                <div className="flex items-center justify-between">
                  <span className="text-label-md text-on-surface-variant">Assigned by: {shift.assignedBy}</span>
                  <button
                    type="button"
                    disabled={actionId === shift.id}
                    onClick={() => void handleCancel(shift.id)}
                    className="text-label-md text-error hover:underline disabled:opacity-50"
                  >
                    Request Cancellation
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={actionId === shift.id}
                  onClick={() => void handleBook(shift.id)}
                  className="w-full rounded-lg bg-primary py-3 text-[16px] font-semibold text-on-primary transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
                >
                  {actionId === shift.id ? 'Booking...' : 'Book Shift'}
                </button>
              )}
            </div>
          </div>
          ))
        )}
      </section>
      </DataState>
    </AppShell>
  )
}
