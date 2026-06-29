import { Router } from 'express'
import { requireAuth, requireRole } from '../middleware.js'
import {
  administerMedication,
  bookShift,
  cancelShift,
  createLeaveRequest,
  getActivityLogs,
  getAppointments,
  getAvailableShiftCount,
  getClinicianPatients,
  getDueMedicationCount,
  getFacilities,
  getFacilityById,
  getLeaveRequests,
  getMedicationsByPatient,
  getShifts,
  getStaffMembers,
} from '../store.js'

const router = Router()

router.use(requireAuth)

router.get('/dashboard/admin', requireRole('admin'), async (_req, res) => {
  const [facilities, openShifts] = await Promise.all([getFacilities(), getAvailableShiftCount()])

  res.json({
    metrics: [
      { label: 'Staffing Level', value: '94.2%', change: '+2.4%', icon: 'groups', tone: 'primary' },
      { label: 'Open Shifts', value: String(openShifts), change: '-12 shifts', icon: 'event_busy', tone: 'error' },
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

router.get('/dashboard/clinician', requireRole('clinician', 'admin'), async (_req, res) => {
  const [patients, medsDue] = await Promise.all([getClinicianPatients(), getDueMedicationCount()])

  res.json({
    patients,
    stats: [
      { label: 'Patients Assigned', value: '8', icon: 'personal_injury' },
      { label: 'Meds Due', value: String(medsDue), icon: 'medication' },
      { label: 'Hours This Week', value: '36h', icon: 'schedule' },
    ],
  })
})

router.get('/facilities', requireRole('admin'), async (_req, res) => {
  res.json({ facilities: await getFacilities() })
})

router.get('/facilities/:id', requireRole('admin'), async (req, res) => {
  const facility = await getFacilityById(req.params.id)
  if (!facility) {
    res.status(404).json({ error: 'Facility not found' })
    return
  }
  res.json({ facility })
})

router.get('/shifts', requireRole('admin', 'clinician'), async (_req, res) => {
  res.json({ shifts: await getShifts() })
})

router.post('/shifts/:id/book', requireRole('clinician', 'admin'), async (req, res) => {
  const result = await bookShift(req.params.id, req.user!.id, req.user!.name)
  if (result.error === 'not_found') {
    res.status(404).json({ error: 'Shift not found' })
    return
  }
  if (result.error === 'not_available') {
    res.status(400).json({ error: 'Shift is not available' })
    return
  }
  res.json({ shift: result.shift })
})

router.post('/shifts/:id/cancel', requireRole('clinician', 'admin'), async (req, res) => {
  const result = await cancelShift(req.params.id, req.user!.id, req.user!.role, req.user!.name)
  if (result.error === 'not_found') {
    res.status(404).json({ error: 'Shift not found' })
    return
  }
  if (result.error === 'forbidden') {
    res.status(403).json({ error: 'Cannot cancel this shift' })
    return
  }
  res.json({ shift: result.shift })
})

router.get('/patients/:patientId/medications', requireRole('clinician', 'admin'), async (req, res) => {
  const medications = await getMedicationsByPatient(req.params.patientId)
  res.json({ medications })
})

router.post('/medications/:id/administer', requireRole('clinician', 'admin'), async (req, res) => {
  const result = await administerMedication(req.params.id, req.user!.name)
  if (result.error === 'not_found') {
    res.status(404).json({ error: 'Medication not found' })
    return
  }
  if (result.error === 'not_due') {
    res.status(400).json({ error: 'Medication is not due for administration' })
    return
  }
  res.json({ medication: result.medication })
})

router.get('/activity-logs', requireRole('admin', 'clinician'), async (_req, res) => {
  res.json({ logs: await getActivityLogs() })
})

router.get('/staff', requireRole('admin'), async (_req, res) => {
  res.json({ staff: await getStaffMembers() })
})

router.get('/appointments', requireRole('patient', 'admin', 'clinician'), async (req, res) => {
  const appointments = await getAppointments(
    req.user!.role === 'patient' ? req.user!.id : undefined,
  )
  res.json({ appointments })
})

router.get('/leave-requests', requireRole('clinician', 'admin'), async (req, res) => {
  const requests = await getLeaveRequests(req.user!.role === 'admin' ? undefined : req.user!.id)
  res.json({ requests })
})

router.post('/leave-requests', requireRole('clinician'), async (req, res) => {
  const { dates, type } = req.body as { dates?: string; type?: string }
  if (!dates || !type) {
    res.status(400).json({ error: 'Dates and leave type are required' })
    return
  }

  const request = await createLeaveRequest(req.user!.id, req.user!.name, dates, type)
  res.status(201).json({ request })
})

export default router
