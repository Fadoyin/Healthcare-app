import { useState } from 'react'
import { Link } from 'react-router-dom'
import { dataApi } from '../../api/client'
import { AppShell } from '../../components/layout/AppShell'
import { Icon } from '../../components/ui/Icon'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { DataState } from '../../components/ui/DataState'
import { LIVE_POLL_MS, useAsyncData } from '../../hooks/useAsyncData'
import { formatTodayHeading } from '../../utils/date'

export function PatientPortalPage() {
  const { theme, toggleTheme } = useTheme()
  const { user } = useAuth()
  const [bookingProvider, setBookingProvider] = useState<{
    name: string
    department: string
    avatar: string
  } | null>(null)
  const [booking, setBooking] = useState(false)
  const { data, loading, error, reload } = useAsyncData(
    () => dataApi.appointments(),
    [],
    { pollInterval: LIVE_POLL_MS },
  )
  const { data: providerData } = useAsyncData(
    () => dataApi.providers(),
    [],
    { pollInterval: LIVE_POLL_MS },
  )
  const appointments = data?.appointments ?? []
  const providers = providerData?.providers ?? []
  const firstName = user?.name.split(' ')[0] ?? 'there'

  const handleBook = async (type: 'In-Person' | 'Telehealth') => {
    if (!bookingProvider) return
    setBooking(true)
    try {
      await dataApi.createAppointment({
        doctor: bookingProvider.name,
        department: bookingProvider.department,
        type,
        date: formatTodayHeading(),
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        avatar: bookingProvider.avatar,
      })
      setBookingProvider(null)
      await reload()
    } finally {
      setBooking(false)
    }
  }

  return (
    <AppShell
      brand="CareFlow"
      navItems={[
        { to: '/patient', label: 'Home', icon: 'dashboard' },
        { to: '/patient/appointments', label: 'Appointments', icon: 'calendar_today' },
        { to: '/patient/telehealth', label: 'Telehealth', icon: 'videocam' },
        { to: '/patient/providers', label: 'Providers', icon: 'medical_services' },
      ]}
      onThemeToggle={toggleTheme}
      theme={theme}
    >
      <section className="mb-6">
        <h1 className="text-headline-lg-mobile font-bold md:text-headline-lg">Welcome back, {firstName}</h1>
        <p className="mt-1 text-body-md text-on-surface-variant">Manage your health and schedule with precision.</p>
      </section>

      <div className="group relative mb-8">
        <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary" />
        <input
          className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest py-3 pl-12 pr-4 text-body-md shadow-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
          placeholder="Search for doctors, clinics, or specialists..."
        />
      </div>

      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-headline-sm font-semibold">Upcoming Appointments</h2>
          <button type="button" className="text-label-md text-primary hover:underline">
            View All
          </button>
        </div>
        <DataState loading={loading} error={error} onRetry={reload}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {appointments.length === 0 ? (
            <p className="col-span-full text-body-md text-on-surface-variant">
              No upcoming appointments. Book one with a provider below.
            </p>
          ) : (
          appointments.map((appt) => (
            <div
              key={appt.id}
              className="clinical-card flex flex-col gap-4 p-6 transition-colors hover:border-primary/30"
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="h-12 w-12 overflow-hidden rounded-full bg-surface-container">
                    <img src={appt.avatar} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <h3 className="text-body-lg font-semibold">{appt.doctor}</h3>
                    <p className="text-body-sm text-on-surface-variant">{appt.department}</p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-label-md ${
                    appt.type === 'Telehealth'
                      ? 'bg-secondary-container/20 text-secondary'
                      : 'bg-primary-container/10 text-primary'
                  }`}
                >
                  {appt.type}
                </span>
              </div>
              <div className="flex items-center gap-8 border-t border-outline-variant/30 pt-2">
                <div className="flex items-center gap-1">
                  <Icon name="calendar_today" className="text-outline" />
                  <span className="text-body-md">{appt.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Icon name="schedule" className="text-outline" />
                  <span className="text-body-md">{appt.time}</span>
                </div>
              </div>
              {appt.type === 'Telehealth' && (
                <Link
                  to="/patient/telehealth"
                  className="rounded-lg bg-primary py-2 text-center text-label-md text-on-primary hover:opacity-90"
                >
                  Join Session
                </Link>
              )}
            </div>
          ))
          )}
        </div>
        </DataState>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-headline-sm font-semibold">Book New Appointment</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { icon: 'medical_services', label: 'Primary Care' },
            { icon: 'psychiatry', label: 'Specialist' },
            { icon: 'videocam', label: 'Telehealth', to: '/patient/telehealth' },
            { icon: 'biotech', label: 'Lab Tests' },
          ].map((item) =>
            item.to ? (
              <Link
                key={item.label}
                to={item.to}
                className="group flex flex-col items-center justify-center rounded-xl border border-outline-variant bg-surface-container-low p-6 transition-all hover:border-primary hover:bg-primary-container/5"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm transition-transform group-hover:scale-110">
                  <Icon name={item.icon} className="text-3xl text-primary" />
                </div>
                <span className="text-label-md">{item.label}</span>
              </Link>
            ) : (
              <button
                key={item.label}
                type="button"
                className="group flex flex-col items-center justify-center rounded-xl border border-outline-variant bg-surface-container-low p-6 transition-all hover:border-primary hover:bg-primary-container/5"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm transition-transform group-hover:scale-110">
                  <Icon name={item.icon} className="text-3xl text-primary" />
                </div>
                <span className="text-label-md">{item.label}</span>
              </button>
            ),
          )}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-headline-sm font-semibold">Recent Providers</h2>
        <div className="hide-scrollbar flex snap-x gap-4 overflow-x-auto pb-2">
          {providers.map((provider) => (
            <div
              key={provider.id}
              className="w-48 flex-shrink-0 snap-start clinical-card flex flex-col items-center p-4 text-center transition-shadow hover:shadow-md"
            >
              <div className="mb-2 h-20 w-20 overflow-hidden rounded-full border-2 border-primary-container/10">
                <img src={provider.avatar} alt="" className="h-full w-full object-cover" />
              </div>
              <h4 className="text-body-md font-semibold">{provider.name}</h4>
              <p className="mb-4 text-label-sm text-on-surface-variant">{provider.specialty}</p>
              <button
                type="button"
                onClick={() =>
                  setBookingProvider({
                    name: provider.name,
                    department: provider.department,
                    avatar: provider.avatar,
                  })
                }
                className="w-full rounded-lg bg-primary py-2 text-label-md text-white hover:bg-primary-container"
              >
                Book Again
              </button>
            </div>
          ))}
        </div>
      </section>

      {bookingProvider && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-surface-container-lowest p-6 shadow-xl">
            <h3 className="text-headline-sm font-semibold">Book with {bookingProvider.name}</h3>
            <p className="mt-2 text-body-sm text-on-surface-variant">{bookingProvider.department}</p>
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                disabled={booking}
                onClick={() => void handleBook('In-Person')}
                className="rounded-lg bg-primary py-3 text-label-md text-on-primary disabled:opacity-60"
              >
                {booking ? 'Booking...' : 'In-Person Visit'}
              </button>
              <button
                type="button"
                disabled={booking}
                onClick={() => void handleBook('Telehealth')}
                className="rounded-lg border border-primary py-3 text-label-md text-primary disabled:opacity-60"
              >
                {booking ? 'Booking...' : 'Telehealth Session'}
              </button>
              <button
                type="button"
                onClick={() => setBookingProvider(null)}
                className="text-label-md text-on-surface-variant hover:underline"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  )
}

export function TelehealthPage() {
  const { theme, toggleTheme } = useTheme()
  const [chatOpen, setChatOpen] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)

  return (
    <div className="relative flex h-dvh flex-col bg-background">
      <header className="flex h-14 items-center justify-between border-b border-outline-variant px-4">
        <div className="flex items-center gap-3">
          <Link to="/patient" className="text-on-surface-variant hover:text-primary">
            <Icon name="arrow_back" />
          </Link>
          <div>
            <p className="text-body-md font-semibold">Telehealth Consultation</p>
            <p className="text-label-sm text-secondary">Live · 12:34</p>
          </div>
        </div>
        <button type="button" onClick={toggleTheme} className="rounded-full p-2 hover:bg-surface-container-low">
          <Icon name={theme === 'dark' ? 'light_mode' : 'dark_mode'} />
        </button>
      </header>

      <div className="relative flex-1 bg-surface-container">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-primary-container">
              <Icon name="person" className="text-white" size={64} />
            </div>
            <p className="text-headline-sm font-semibold">Dr. Sarah Jenkins</p>
            <p className="text-body-sm text-on-surface-variant">Pediatrics · Video connected</p>
          </div>
        </div>
        <div className="absolute bottom-4 right-4 h-28 w-40 overflow-hidden rounded-xl border-2 border-white bg-surface-container-high shadow-lg">
          <div className="flex h-full items-center justify-center bg-surface-container">
            <span className="text-label-sm text-on-surface-variant">You</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 border-t border-outline-variant bg-surface-container-lowest px-4 py-4">
        <button type="button" className="rounded-full bg-surface-container-high p-4">
          <Icon name="mic" />
        </button>
        <button type="button" className="rounded-full bg-surface-container-high p-4">
          <Icon name="videocam" />
        </button>
        <button type="button" className="rounded-full bg-error p-4 text-white">
          <Icon name="call_end" />
        </button>
        <button type="button" onClick={() => setChatOpen(!chatOpen)} className="rounded-full bg-surface-container-high p-4">
          <Icon name="chat" />
        </button>
        <button type="button" onClick={() => setNotesOpen(!notesOpen)} className="rounded-full bg-primary p-4 text-white">
          <Icon name="clinical_notes" />
        </button>
      </div>

      {chatOpen && (
        <div className="absolute bottom-20 right-4 w-80 rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-xl">
          <h3 className="mb-3 text-headline-sm font-semibold">Chat & Files</h3>
          <div className="mb-3 space-y-2">
            <div className="rounded-lg bg-surface-container-low p-2 text-body-sm">How are you feeling today?</div>
            <div className="ml-8 rounded-lg bg-primary/10 p-2 text-body-sm">Much better, thank you doctor.</div>
          </div>
          <input className="w-full rounded-lg border border-outline-variant px-3 py-2 text-body-sm" placeholder="Type a message..." />
        </div>
      )}

      {notesOpen && (
        <div className="absolute inset-0 flex items-end bg-black/40">
          <div className="w-full rounded-t-xl bg-surface-container-lowest p-6">
            <h3 className="mb-4 text-headline-sm font-semibold">Clinical Notes</h3>
            <textarea className="w-full rounded-lg border border-outline-variant p-4 text-body-md" rows={4} placeholder="Session notes..." />
            <button type="button" onClick={() => setNotesOpen(false)} className="mt-4 w-full rounded-lg bg-primary py-2 text-on-primary">
              Save Notes
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export function PatientAppointmentsPage() {
  return <PatientPortalPage />
}

export function PatientProvidersPage() {
  const { theme, toggleTheme } = useTheme()
  const { data, loading, error, reload } = useAsyncData(
    () => dataApi.providers(),
    [],
    { pollInterval: LIVE_POLL_MS },
  )
  const providers = data?.providers ?? []

  return (
    <AppShell
      brand="CareFlow"
      navItems={[
        { to: '/patient', label: 'Home', icon: 'dashboard' },
        { to: '/patient/appointments', label: 'Appointments', icon: 'calendar_today' },
        { to: '/patient/telehealth', label: 'Telehealth', icon: 'videocam' },
        { to: '/patient/providers', label: 'Providers', icon: 'medical_services' },
      ]}
      onThemeToggle={toggleTheme}
      theme={theme}
    >
      <h2 className="mb-6 text-headline-lg font-bold">Your Providers</h2>
      <DataState loading={loading} error={error} onRetry={reload}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {providers.map((provider) => (
          <div key={provider.id} className="clinical-card flex flex-col items-center p-6 text-center">
            <div className="mb-4 h-24 w-24 overflow-hidden rounded-full border-2 border-primary-container/10">
              <img src={provider.avatar} alt="" className="h-full w-full object-cover" />
            </div>
            <h3 className="text-headline-sm font-semibold">{provider.name}</h3>
            <p className="mb-4 text-body-sm text-on-surface-variant">{provider.specialty}</p>
            <Link
              to="/patient"
              className="w-full rounded-lg bg-primary py-2 text-center text-label-md text-on-primary"
            >
              Schedule Appointment
            </Link>
          </div>
        ))}
      </div>
      </DataState>
    </AppShell>
  )
}
