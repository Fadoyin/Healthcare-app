import { Router } from 'express'
import { requireAuth, requireRole } from '../middleware.js'
import {
  activityLogs,
  addActivityLog,
  appointments,
  clinicianPatients,
  facilities,
  leaveRequests,
  medications,
  shifts,
  staffMembers,
} from '../data.js'

const router = Router()

router.use(requireAuth)

router.get('/dashboard/admin', requireRole('admin'), (_req, res) => {
  res.json({
    metrics: [
      { label: 'Staffing Level', value: '94.2%', change: '+2.4%', icon: 'groups', tone: 'primary' },
      { label: 'Open Shifts', value: String(shifts.filter((s) => s.status === 'available').length), change: '-12 shifts', icon: 'event_busy', tone: 'error' },
      { label: 'Bed Occupancy', value: '88.7%', change: '+5.1%', icon: 'bed', tone: 'secondary' },
    ],
    urgentActions: [
      { id: '1', severity: 'critical', icon: 'warning', title: 'Staff Shortage: Wing B', description: 'Northside Facility requires immediate RN coverage.' },
      { id: '2', severity: 'critical', icon: 'medical_information', title: 'Compliance Renewal', description: 'Medical equipment certification expiring in 48h.' },
      { id: '3', severity: 'info', icon: 'description', title: 'Pending Incident Report', description: 'Review required for Case #4829 from East Wing.' },
    ],
    facilities,
  })
})

router.get('/dashboard/clinician', requireRole('clinician', 'admin'), (_req, res) => {
  res.json({
    patients: clinicianPatients,
    stats: [
      { label: 'Patients Assigned', value: '8', icon: 'personal_injury' },
      { label: 'Meds Due', value: String(medications.filter((m) => m.status === 'due').length), icon: 'medication' },
      { label: 'Hours This Week', value: '36h', icon: 'schedule' },
    ],
  })
})

router.get('/facilities', requireRole('admin'), (_req, res) => {
  res.json({ facilities })
})

router.get('/facilities/:id', requireRole('admin'), (req, res) => {
  const facility = facilities.find((f) => f.id === req.params.id)
  if (!facility) {
    res.status(404).json({ error: 'Facility not found' })
    return
  }
  res.json({ facility })
})

router.get('/shifts', requireRole('admin', 'clinician'), (_req, res) => {
  res.json({ shifts })
})

router.post('/shifts/:id/book', requireRole('clinician', 'admin'), (req, res) => {
  const shift = shifts.find((s) => s.id === req.params.id)
  if (!shift) {
    res.status(404).json({ error: 'Shift not found' })
    return
  }
  if (shift.status !== 'available') {
    res.status(400).json({ error: 'Shift is not available' })
    return
  }

  shift.status = 'confirmed'
  shift.bookedBy = req.user!.id
  shift.assignedBy = 'Self-booked'

  addActivityLog({
    type: 'Clinical',
    user: req.user!.name,
    action: `Booked ${shift.title} — ${shift.department}`,
    severity: 'normal',
  })

  res.json({ shift })
})

router.post('/shifts/:id/cancel', requireRole('clinician', 'admin'), (req, res) => {
  const shift = shifts.find((s) => s.id === req.params.id)
  if (!shift) {
    res.status(404).json({ error: 'Shift not found' })
    return
  }
  if (shift.bookedBy !== req.user!.id && req.user!.role !== 'admin') {
    res.status(403).json({ error: 'Cannot cancel this shift' })
    return
  }

  shift.status = 'available'
  delete shift.bookedBy
  delete shift.assignedBy

  addActivityLog({
    type: 'Clinical',
    user: req.user!.name,
    action: `Cancelled ${shift.title} — ${shift.department}`,
    severity: 'normal',
  })

  res.json({ shift })
})

router.get('/patients/:patientId/medications', requireRole('clinician', 'admin'), (req, res) => {
  const meds = medications.filter((m) => m.patientId === req.params.patientId)
  res.json({ medications: meds })
})

router.post('/medications/:id/administer', requireRole('clinician', 'admin'), (req, res) => {
  const med = medications.find((m) => m.id === req.params.id)
  if (!med) {
    res.status(404).json({ error: 'Medication not found' })
    return
  }
  if (med.status !== 'due') {
    res.status(400).json({ error: 'Medication is not due for administration' })
    return
  }

  med.status = 'administered'
  med.administeredAt = new Date().toISOString()
  med.administeredBy = req.user!.name

  addActivityLog({
    type: 'Clinical',
    user: req.user!.name,
    action: `Administered ${med.name} (${med.dose}) to patient ${med.patientId}`,
    severity: 'normal',
  })

  res.json({ medication: med })
})

router.get('/activity-logs', requireRole('admin', 'clinician'), (_req, res) => {
  res.json({ logs: activityLogs })
})

router.get('/staff', requireRole('admin'), (_req, res) => {
  res.json({ staff: staffMembers })
})

router.get('/appointments', requireRole('patient', 'admin', 'clinician'), (req, res) => {
  const userAppointments =
    req.user!.role === 'patient'
      ? appointments.filter((a) => a.patientId === req.user!.id)
      : appointments
  res.json({ appointments: userAppointments })
})

router.get('/leave-requests', requireRole('clinician', 'admin'), (req, res) => {
  const requests =
    req.user!.role === 'admin'
      ? leaveRequests
      : leaveRequests.filter((r) => r.userId === req.user!.id)
  res.json({ requests })
})

router.post('/leave-requests', requireRole('clinician'), (req, res) => {
  const { dates, type } = req.body as { dates?: string; type?: string }
  if (!dates || !type) {
    res.status(400).json({ error: 'Dates and leave type are required' })
    return
  }

  const request = {
    id: `l${Date.now()}`,
    userId: req.user!.id,
    dates,
    type,
    status: 'Pending' as const,
  }
  leaveRequests.unshift(request)

  addActivityLog({
    type: 'Clinical',
    user: req.user!.name,
    action: `Submitted leave request: ${type} (${dates})`,
    severity: 'normal',
  })

  res.status(201).json({ request })
})

export default router
