import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { dataApi } from '../../api/client'
import { AppShell } from '../../components/layout/AppShell'
import { Icon } from '../../components/ui/Icon'
import { useTheme } from '../../context/ThemeContext'
import { DataState } from '../../components/ui/DataState'
import { LIVE_POLL_MS, useAsyncData } from '../../hooks/useAsyncData'

const PATIENT_ID = 'p1'

export function MedicationAdministrationPage() {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')
  const [scanOpen, setScanOpen] = useState(false)
  const [actionId, setActionId] = useState<string | null>(null)
  const { data, loading, error, reload } = useAsyncData(
    () => dataApi.medications(PATIENT_ID),
    [],
    { pollInterval: LIVE_POLL_MS },
  )
  const medications = data?.medications ?? []

  const handleAdminister = async (id: string) => {
    setActionId(id)
    try {
      await dataApi.administerMedication(id)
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

  const dueCount = medications.filter((m) => m.status === 'due').length

  return (
    <AppShell
      brand={isAdmin ? 'CareCommand' : 'CareFlow'}
      navItems={navItems}
      onThemeToggle={toggleTheme}
      theme={theme}
    >
      <section className="mb-6">
        <div className="clinical-card flex flex-col justify-between gap-4 p-6 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center rounded-xl bg-primary-container p-4 text-white">
              <Icon name="personal_injury" size={32} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-headline-md font-semibold">John Doe</h2>
                <span className="rounded bg-surface-container-highest px-2 py-0.5 text-label-md uppercase tracking-wider text-on-surface-variant">
                  RM 402
                </span>
              </div>
              <p className="mt-1 text-body-md text-on-surface-variant">DOB: 12/04/1978 · Male · ID: #CF-98231</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2 rounded-lg border-l-4 border-error bg-error-container px-4 py-2 text-on-error-container">
              <Icon name="warning" size={20} />
              <span className="text-label-md">ALLERGY: PENICILLIN</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border-l-4 border-tertiary bg-tertiary-fixed px-4 py-2 text-on-tertiary-fixed">
              <Icon name="priority_high" size={20} />
              <span className="text-label-md">FALL RISK: HIGH</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2">
          <Icon name="schedule" className="text-primary" />
          <span className="text-headline-sm font-semibold">08:00 AM Medications</span>
          <span className="text-body-sm text-on-surface-variant">({dueCount} items remaining)</span>
        </div>
        <button
          type="button"
          onClick={() => setScanOpen(true)}
          className="flex w-full items-center justify-center gap-4 rounded-xl bg-primary px-8 py-4 text-label-md text-white shadow-md transition-all hover:opacity-90 active:scale-95 sm:w-auto"
        >
          <Icon name="barcode_scanner" />
          SCAN PATIENT WRISTBAND
        </button>
      </section>

      <DataState loading={loading} error={error} onRetry={reload}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {medications.map((med) => (
          <div
            key={med.id}
            className={`clinical-card p-6 ${med.priority ? 'md:col-span-2 lg:col-span-2' : ''} ${
              med.status === 'upcoming' ? 'opacity-70' : med.status === 'administered' ? 'opacity-60' : ''
            }`}
          >
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="text-headline-sm font-semibold">{med.name}</h3>
                <p className="text-body-md text-on-surface-variant">{med.dose}</p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-label-sm ${
                  med.status === 'due'
                    ? 'bg-primary/10 text-primary'
                    : med.status === 'administered'
                      ? 'bg-secondary-container/30 text-secondary'
                      : 'bg-surface-container-high text-on-surface-variant'
                }`}
              >
                {med.status === 'due' ? 'Due Now' : med.status === 'administered' ? 'Given' : 'Upcoming'}
              </span>
            </div>
            <p className="mb-4 text-label-md text-on-surface-variant">{med.schedule}</p>
            {med.status === 'due' && (
              <button
                type="button"
                disabled={actionId === med.id}
                onClick={() => void handleAdminister(med.id)}
                className="w-full rounded-lg bg-secondary py-3 text-label-md text-on-secondary hover:opacity-90 disabled:opacity-50"
              >
                {actionId === med.id ? 'Recording...' : 'Administer & Sign'}
              </button>
            )}
            {med.status === 'administered' && med.administeredBy && (
              <p className="text-body-sm text-on-surface-variant">Signed by {med.administeredBy}</p>
            )}
          </div>
        ))}
      </div>
      </DataState>

      <section className="mt-6 clinical-card p-6">
        <h3 className="mb-4 text-headline-sm font-semibold">Clinical Observations</h3>
        <textarea
          className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest p-4 text-body-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
          rows={3}
          placeholder="Add notes about patient response, vitals, or concerns..."
        />
      </section>

      {scanOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/20 backdrop-blur-sm">
          <div className="mx-4 w-full max-w-md rounded-xl border-2 border-dashed border-primary bg-surface-container-lowest p-8 text-center">
            <Icon name="barcode_scanner" className="mb-4 text-primary" size={48} />
            <h3 className="text-headline-sm font-semibold">Scanning Wristband...</h3>
            <p className="mt-2 text-body-md text-on-surface-variant">Hold barcode steady under scanner</p>
            <button
              type="button"
              onClick={() => {
                setScanOpen(false)
                void reload()
              }}
              className="mt-6 rounded-lg bg-primary px-6 py-2 text-label-md text-on-primary"
            >
              Simulate Scan Complete
            </button>
          </div>
        </div>
      )}
    </AppShell>
  )
}
