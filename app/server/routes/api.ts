import { Router } from 'express'
import { requireAuth, requireRole } from '../middleware.js'
import {
  administerMedication,
  bookShift,
  cancelShift,
  createAppointment,
  createLeaveRequest,
  getActivityLogStats,
  getActivityLogs,
  getAdminMetrics,
  getAnalyticsSummary,
  getAppointments,
  getClinicianPatients,
  getClinicianWeeklyHours,
  getDueMedicationCount,
  getFacilities,
  getFacilityById,
  getLeaveRequests,
  getMedicationsByPatient,
  getProviders,
  getShifts,
  getStaffMembers,
  getStaffStats,
  getUrgentActions,
} from '../store.js'

const router = Router()

router.use(requireAuth)

router.get('/dashboard/admin', requireRole('admin'), async (_req, res) => {
  const [metrics, urgentActions, facilities] = await Promise.all([
    getAdminMetrics(),
    getUrgentActions(),
    getFacilities(),
  ])

  res.json({ metrics, urgentActions, facilities })
})

router.get('/dashboard/clinician', requireRole('clinician', 'admin'), async (req, res) => {
  const userId = req.user!.id
  const [patients, medsDue, weeklyHours] = await Promise.all([
    getClinicianPatients(),
    getDueMedicationCount(),
    getClinicianWeeklyHours(userId),
  ])

  res.json({
    patients,
    weeklyHours,
    stats: [
      { label: 'Patients Assigned', value: String(patients.length), icon: 'personal_injury' },
      { label: 'Meds Due', value: String(medsDue), icon: 'medication' },
      { label: 'Hours This Week', value: `${weeklyHours}h`, icon: 'schedule' },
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
  const [logs, stats] = await Promise.all([getActivityLogs(), getActivityLogStats()])
  res.json({ logs, stats })
})

router.get('/staff', requireRole('admin'), async (_req, res) => {
  const [staff, stats] = await Promise.all([getStaffMembers(), getStaffStats()])
  res.json({ staff, stats })
})

router.get('/analytics', requireRole('admin'), async (_req, res) => {
  res.json(await getAnalyticsSummary())
})

router.get('/providers', requireRole('patient', 'admin', 'clinician'), async (_req, res) => {
  res.json({ providers: await getProviders() })
})

router.get('/appointments', requireRole('patient', 'admin', 'clinician'), async (req, res) => {
  const appointments = await getAppointments(
    req.user!.role === 'patient' ? req.user!.id : undefined,
  )
  res.json({ appointments })
})

router.post('/appointments', requireRole('patient'), async (req, res) => {
  const { doctor, department, type, date, time, avatar } = req.body as {
    doctor?: string
    department?: string
    type?: 'In-Person' | 'Telehealth'
    date?: string
    time?: string
    avatar?: string
  }

  if (!doctor || !department || !type || !date || !time) {
    res.status(400).json({ error: 'Doctor, department, type, date, and time are required' })
    return
  }

  const appointment = await createAppointment(req.user!.id, req.user!.name, {
    doctor,
    department,
    type,
    date,
    time,
    avatar,
  })

  res.status(201).json({ appointment })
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
