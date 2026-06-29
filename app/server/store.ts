import bcrypt from 'bcryptjs'
import type {
  ActivityLog,
  Appointment,
  Facility,
  LeaveRequest,
  Medication,
  Shift,
  StaffMember,
  User,
  UserRole,
} from '../src/api/types.js'
import {
  AVATAR_ADMIN,
  AVATAR_CLINICIAN,
  AVATAR_PATIENT,
} from './data.js'
import { prisma } from './db.js'

interface StoredUser extends User {
  passwordHash: string
}

function mapUser(row: {
  id: string
  email: string
  name: string
  role: string
  avatar: string
  title: string
  passwordHash: string
}): StoredUser {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    role: row.role as UserRole,
    avatar: row.avatar,
    title: row.title,
    passwordHash: row.passwordHash,
  }
}

function mapFacility(row: {
  id: string
  name: string
  location: string
  status: string
  occupancy: number
  openShifts: number
  incidentRate: number
  incidentTrend: string
}): Facility {
  return {
    id: row.id,
    name: row.name,
    location: row.location,
    status: row.status as Facility['status'],
    occupancy: row.occupancy,
    openShifts: row.openShifts,
    incidentRate: row.incidentRate,
    incidentTrend: row.incidentTrend as Facility['incidentTrend'],
  }
}

function mapShift(row: {
  id: string
  department: string
  deptIcon: string
  title: string
  time: string
  role: string
  status: string
  assignedBy: string | null
  urgent: boolean
  bookedById: string | null
}): Shift {
  return {
    id: row.id,
    department: row.department,
    deptIcon: row.deptIcon,
    title: row.title,
    time: row.time,
    role: row.role,
    status: row.status as Shift['status'],
    ...(row.assignedBy ? { assignedBy: row.assignedBy } : {}),
    ...(row.urgent ? { urgent: true } : {}),
    ...(row.bookedById ? { bookedBy: row.bookedById } : {}),
  }
}

function mapMedication(row: {
  id: string
  patientId: string
  name: string
  dose: string
  schedule: string
  status: string
  priority: boolean
  administeredAt: Date | null
  administeredBy: string | null
}): Medication {
  return {
    id: row.id,
    patientId: row.patientId,
    name: row.name,
    dose: row.dose,
    schedule: row.schedule,
    status: row.status as Medication['status'],
    ...(row.priority ? { priority: true } : {}),
    ...(row.administeredAt ? { administeredAt: row.administeredAt.toISOString() } : {}),
    ...(row.administeredBy ? { administeredBy: row.administeredBy } : {}),
  }
}

function mapActivityLog(row: {
  id: string
  type: string
  user: string
  action: string
  timestamp: string
  severity: string
  createdAt: Date
}): ActivityLog {
  return {
    id: row.id,
    type: row.type,
    user: row.user,
    action: row.action,
    timestamp: row.createdAt.toISOString(),
    severity: row.severity as ActivityLog['severity'],
  }
}

function mapLeaveRequest(row: {
  id: string
  userId: string
  dates: string
  type: string
  status: string
}): LeaveRequest {
  return {
    id: row.id,
    userId: row.userId,
    dates: row.dates,
    type: row.type,
    status: row.status as LeaveRequest['status'],
  }
}

function mapAppointment(row: {
  id: string
  patientId: string
  doctor: string
  department: string
  type: string
  date: string
  time: string
  avatar: string
}): Appointment {
  return {
    id: row.id,
    patientId: row.patientId,
    doctor: row.doctor,
    department: row.department,
    type: row.type === 'InPerson' ? 'In-Person' : 'Telehealth',
    date: row.date,
    time: row.time,
    avatar: row.avatar,
  }
}

function mapStaffMember(row: {
  id: string
  name: string
  role: string
  dept: string
  status: string
  credentials: string
}): StaffMember {
  return {
    id: row.id,
    name: row.name,
    role: row.role,
    dept: row.dept,
    status: row.status,
    credentials: row.credentials,
  }
}

export async function findUserByEmail(email: string) {
  const row = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  })
  return row ? mapUser(row) : undefined
}

export async function findUserById(id: string) {
  const row = await prisma.user.findUnique({ where: { id } })
  return row ? mapUser(row) : undefined
}

const roleDefaults: Record<UserRole, { avatar: string; title: string }> = {
  admin: { avatar: AVATAR_ADMIN, title: 'Administrator' },
  clinician: { avatar: AVATAR_CLINICIAN, title: 'Clinician' },
  patient: { avatar: AVATAR_PATIENT, title: 'Patient' },
}

export async function createUser(input: {
  name: string
  email: string
  password: string
  role: UserRole
}) {
  const email = input.email.trim().toLowerCase()
  const existing = await findUserByEmail(email)
  if (existing) {
    return { error: 'email_taken' as const }
  }

  const defaults = roleDefaults[input.role]
  const row = await prisma.user.create({
    data: {
      id: `u${Date.now()}`,
      email,
      passwordHash: await bcrypt.hash(input.password, 10),
      name: input.name.trim(),
      role: input.role,
      avatar: defaults.avatar,
      title: defaults.title,
    },
  })

  await addActivityLog({
    type: 'System',
    user: row.name,
    action: `Created ${row.role} account`,
    severity: 'normal',
  })

  if (input.role === 'clinician') {
    await prisma.staffMember.create({
      data: {
        id: `st${Date.now()}`,
        name: row.name,
        role: 'Clinician',
        dept: 'General Medicine',
        status: 'Active',
        credentials: 'Valid',
      },
    })
  }

  return { user: mapUser(row) }
}

export async function getFacilities() {
  const rows = await prisma.facility.findMany({ orderBy: { name: 'asc' } })
  const shiftCounts = await prisma.shift.groupBy({
    by: ['facilityId'],
    where: { status: 'available', facilityId: { not: null } },
    _count: { _all: true },
  })
  const openByFacility = new Map(
    shiftCounts.map((entry) => [entry.facilityId!, entry._count._all]),
  )

  return rows.map((row) =>
    mapFacility({
      ...row,
      openShifts: openByFacility.get(row.id) ?? 0,
    }),
  )
}

export async function getFacilityById(id: string) {
  const row = await prisma.facility.findUnique({ where: { id } })
  return row ? mapFacility(row) : undefined
}

export async function getShifts() {
  const rows = await prisma.shift.findMany({ orderBy: { id: 'asc' } })
  return rows.map(mapShift)
}

export async function getAvailableShiftCount() {
  return prisma.shift.count({ where: { status: 'available' } })
}

export async function bookShift(shiftId: string, userId: string, userName: string) {
  const existing = await prisma.shift.findUnique({ where: { id: shiftId } })
  if (!existing) return { error: 'not_found' as const }
  if (existing.status !== 'available') return { error: 'not_available' as const }

  const row = await prisma.shift.update({
    where: { id: shiftId },
    data: {
      status: 'confirmed',
      bookedById: userId,
      assignedBy: 'Self-booked',
    },
  })

  await addActivityLog({
    type: 'Clinical',
    user: userName,
    action: `Booked ${row.title} — ${row.department}`,
    severity: 'normal',
  })

  return { shift: mapShift(row) }
}

export async function cancelShift(
  shiftId: string,
  userId: string,
  userRole: UserRole,
  userName: string,
) {
  const existing = await prisma.shift.findUnique({ where: { id: shiftId } })
  if (!existing) return { error: 'not_found' as const }
  if (existing.bookedById !== userId && userRole !== 'admin') {
    return { error: 'forbidden' as const }
  }

  const row = await prisma.shift.update({
    where: { id: shiftId },
    data: {
      status: 'available',
      bookedById: null,
      assignedBy: null,
    },
  })

  await addActivityLog({
    type: 'Clinical',
    user: userName,
    action: `Cancelled ${row.title} — ${row.department}`,
    severity: 'normal',
  })

  return { shift: mapShift(row) }
}

export async function getMedicationsByPatient(patientId: string) {
  const rows = await prisma.medication.findMany({
    where: { patientId },
    orderBy: { schedule: 'asc' },
  })
  return rows.map(mapMedication)
}

export async function getDueMedicationCount() {
  return prisma.medication.count({ where: { status: 'due' } })
}

export async function administerMedication(medId: string, userName: string) {
  const existing = await prisma.medication.findUnique({ where: { id: medId } })
  if (!existing) return { error: 'not_found' as const }
  if (existing.status !== 'due') return { error: 'not_due' as const }

  const row = await prisma.medication.update({
    where: { id: medId },
    data: {
      status: 'administered',
      administeredAt: new Date(),
      administeredBy: userName,
    },
  })

  await addActivityLog({
    type: 'Clinical',
    user: userName,
    action: `Administered ${row.name} (${row.dose}) to patient ${row.patientId}`,
    severity: 'normal',
  })

  return { medication: mapMedication(row) }
}

export async function getActivityLogs() {
  const rows = await prisma.activityLog.findMany({
    orderBy: { createdAt: 'desc' },
  })
  return rows.map(mapActivityLog)
}

export async function addActivityLog(entry: Omit<ActivityLog, 'id' | 'timestamp'>) {
  const now = new Date()
  const log = await prisma.activityLog.create({
    data: {
      id: `a${Date.now()}`,
      type: entry.type,
      user: entry.user,
      action: entry.action,
      timestamp: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      severity: entry.severity,
      createdAt: now,
    },
  })
  return mapActivityLog(log)
}

export async function getStaffMembers() {
  const rows = await prisma.staffMember.findMany({ orderBy: { name: 'asc' } })
  return rows.map(mapStaffMember)
}

export async function getAppointments(patientId?: string) {
  const rows = await prisma.appointment.findMany({
    where: patientId ? { patientId } : undefined,
    orderBy: { date: 'asc' },
  })
  return rows.map(mapAppointment)
}

export async function getLeaveRequests(userId?: string) {
  const rows = await prisma.leaveRequest.findMany({
    where: userId ? { userId } : undefined,
    orderBy: { id: 'asc' },
  })
  return rows.map(mapLeaveRequest)
}

export async function createLeaveRequest(
  userId: string,
  userName: string,
  dates: string,
  type: string,
) {
  const row = await prisma.leaveRequest.create({
    data: {
      id: `l${Date.now()}`,
      userId,
      dates,
      type,
      status: 'Pending',
    },
  })

  await addActivityLog({
    type: 'Clinical',
    user: userName,
    action: `Submitted leave request: ${type} (${dates})`,
    severity: 'normal',
  })

  return mapLeaveRequest(row)
}

export async function getClinicianPatients() {
  const rows = await prisma.patient.findMany({
    include: { medications: { where: { status: 'due' } } },
    orderBy: { room: 'asc' },
  })

  return rows.map((patient) => ({
    id: patient.id,
    name: patient.name,
    room: patient.room,
    status: patient.status,
    medsDue: patient.medications.length,
  }))
}

export async function getClinicianWeeklyHours(userId: string) {
  const weekStart = new Date()
  weekStart.setHours(0, 0, 0, 0)
  weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7))

  const shifts = await prisma.shift.findMany({
    where: {
      bookedById: userId,
      status: 'confirmed',
      scheduledAt: { gte: weekStart },
    },
  })

  return shifts.reduce((total, shift) => total + shift.durationHours, 0)
}

export async function getAdminMetrics() {
  const [staffTotal, onDutyStaff, facilities, openShifts, confirmedShifts] = await Promise.all([
    prisma.staffMember.count(),
    prisma.staffMember.count({
      where: { status: { in: ['On Shift', 'Active', 'On Call'] } },
    }),
    prisma.facility.findMany(),
    prisma.shift.count({ where: { status: 'available' } }),
    prisma.shift.count({ where: { status: 'confirmed' } }),
  ])

  const staffingLevel = staffTotal > 0 ? Math.round((onDutyStaff / staffTotal) * 1000) / 10 : 0
  const avgOccupancy =
    facilities.length > 0
      ? Math.round((facilities.reduce((sum, facility) => sum + facility.occupancy, 0) / facilities.length) * 10) /
        10
      : 0

  return [
    {
      label: 'Staffing Level',
      value: `${staffingLevel}%`,
      change: `${onDutyStaff} on duty`,
      icon: 'groups',
      tone: 'primary' as const,
    },
    {
      label: 'Open Shifts',
      value: String(openShifts),
      change: `${confirmedShifts} filled`,
      icon: 'event_busy',
      tone: (openShifts > 5 ? 'error' : 'secondary') as 'error' | 'secondary',
    },
    {
      label: 'Bed Occupancy',
      value: `${avgOccupancy}%`,
      change: `${facilities.length} facilities`,
      icon: 'bed',
      tone: 'secondary' as const,
    },
  ]
}

export async function getUrgentActions() {
  const actions: import('../src/api/types.js').UrgentAction[] = []
  const facilities = await getFacilities()

  for (const facility of facilities.filter((entry) => entry.openShifts >= 3)) {
    actions.push({
      id: `staff-${facility.id}`,
      severity: 'critical',
      icon: 'warning',
      title: `Staff Shortage: ${facility.name}`,
      description: `${facility.openShifts} open shifts need coverage.`,
    })
  }

  const pendingLeave = await prisma.leaveRequest.count({ where: { status: 'Pending' } })
  if (pendingLeave > 0) {
    actions.push({
      id: 'leave-pending',
      severity: 'info',
      icon: 'beach_access',
      title: 'Pending Leave Requests',
      description: `${pendingLeave} request(s) awaiting approval.`,
    })
  }

  const medsDue = await getDueMedicationCount()
  if (medsDue > 0) {
    actions.push({
      id: 'meds-due',
      severity: 'critical',
      icon: 'medication',
      title: 'Medications Due',
      description: `${medsDue} dose(s) require administration.`,
    })
  }

  const recentErrors = await prisma.activityLog.count({
    where: {
      severity: 'error',
      createdAt: { gte: new Date(Date.now() - 86_400_000) },
    },
  })
  if (recentErrors > 0) {
    actions.push({
      id: 'system-errors',
      severity: 'critical',
      icon: 'error',
      title: 'System Alerts',
      description: `${recentErrors} error(s) in the last 24 hours.`,
    })
  }

  return actions.slice(0, 5)
}

export async function getPublicStats() {
  const [facilities, activeStaff, patients, openShifts] = await Promise.all([
    prisma.facility.count(),
    prisma.staffMember.count({
      where: { status: { in: ['On Shift', 'Active', 'On Call'] } },
    }),
    prisma.patient.count(),
    prisma.shift.count({ where: { status: 'available' } }),
  ])

  return { facilities, activeStaff, patients, openShifts }
}

export async function getStaffStats() {
  const [total, onCall, pendingCreds, patients] = await Promise.all([
    prisma.staffMember.count(),
    prisma.staffMember.count({ where: { status: 'On Call' } }),
    prisma.staffMember.count({ where: { credentials: 'Pending' } }),
    prisma.patient.count(),
  ])

  const ratio = total > 0 ? (patients / total).toFixed(1) : '0'

  return {
    activeStaff: total,
    onCall,
    pendingCredentials: pendingCreds,
    staffRatio: `1:${ratio}`,
  }
}

export async function getAnalyticsSummary() {
  const [facilities, openShifts, confirmedShifts] = await Promise.all([
    prisma.facility.findMany(),
    prisma.shift.count({ where: { status: 'available' } }),
    prisma.shift.count({ where: { status: 'confirmed' } }),
  ])

  const avgOccupancy =
    facilities.length > 0
      ? facilities.reduce((sum, facility) => sum + facility.occupancy, 0) / facilities.length
      : 0
  const peakOccupancy =
    facilities.length > 0 ? Math.max(...facilities.map((facility) => facility.occupancy)) : 0

  return {
    avgOccupancy: `${Math.round(avgOccupancy * 10) / 10}%`,
    peakLoad: `${peakOccupancy}%`,
    openShifts30d: String(openShifts + confirmedShifts),
    monthlyOccupancy: facilities.map((facility) => facility.occupancy),
  }
}

export async function getActivityLogStats() {
  const since = new Date(Date.now() - 86_400_000)
  const [last24h, errors] = await Promise.all([
    prisma.activityLog.count({ where: { createdAt: { gte: since } } }),
    prisma.activityLog.count({ where: { severity: 'error', createdAt: { gte: since } } }),
  ])

  const integrity = last24h > 0 ? Math.round(((last24h - errors) / last24h) * 1000) / 10 : 100

  return { last24h, integrity }
}

export async function getProviders() {
  const staff = await prisma.staffMember.findMany({ orderBy: { name: 'asc' } })

  return staff.map((member) => ({
    id: member.id,
    name: member.name,
    specialty: member.dept,
    avatar: AVATAR_CLINICIAN,
    department: member.dept,
  }))
}

export async function createAppointment(
  patientId: string,
  patientName: string,
  input: {
    doctor: string
    department: string
    type: 'In-Person' | 'Telehealth'
    date: string
    time: string
    avatar?: string
  },
) {
  const row = await prisma.appointment.create({
    data: {
      id: `ap${Date.now()}`,
      patientId,
      doctor: input.doctor,
      department: input.department,
      type: input.type === 'In-Person' ? 'InPerson' : 'Telehealth',
      date: input.date,
      time: input.time,
      avatar: input.avatar ?? AVATAR_CLINICIAN,
    },
  })

  await addActivityLog({
    type: 'Clinical',
    user: patientName,
    action: `Booked ${input.type} appointment with ${input.doctor}`,
    severity: 'normal',
  })

  return mapAppointment(row)
}

export async function isDatabaseSeeded() {
  const count = await prisma.facility.count()
  return count > 0
}

export async function seedDatabase() {
  await prisma.activityLog.create({
    data: {
      id: 'a-boot',
      type: 'System',
      user: 'System',
      action: 'CareCommand platform initialized — live data sync active',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      severity: 'normal',
    },
  })

  await prisma.facility.createMany({
    data: [
      {
        id: 'northside',
        name: 'Northside Medical Center',
        location: 'Chicago, IL',
        status: 'Active',
        occupancy: 92,
        openShifts: 0,
        incidentRate: -0.2,
        incidentTrend: 'down',
      },
      {
        id: 'westside',
        name: 'Westside Wellness Wing',
        location: 'Oak Park, IL',
        status: 'Active',
        occupancy: 78,
        openShifts: 0,
        incidentRate: 1.1,
        incidentTrend: 'up',
      },
      {
        id: 'lakeside',
        name: 'Lakeside Rehabilitation',
        location: 'Evanston, IL',
        status: 'Maintenance',
        occupancy: 45,
        openShifts: 0,
        incidentRate: 0,
        incidentTrend: 'down',
      },
    ],
  })

  const now = new Date()
  await prisma.shift.createMany({
    data: [
      {
        id: 's1',
        facilityId: 'northside',
        department: 'Emergency Dept (ER)',
        deptIcon: 'emergency',
        title: 'Night Shift',
        time: '19:00 — 07:00 (12h)',
        role: 'Senior Staff Nurse',
        status: 'available',
        durationHours: 12,
        scheduledAt: now,
      },
      {
        id: 's2',
        facilityId: 'northside',
        department: 'ICU - Unit A',
        deptIcon: 'monitor_heart',
        title: 'Day Shift',
        time: '07:00 — 19:00 (12h)',
        role: 'Registered Nurse',
        status: 'available',
        durationHours: 12,
        scheduledAt: now,
      },
      {
        id: 's3',
        facilityId: 'westside',
        department: 'Surgery - Theatre 4',
        deptIcon: 'stethoscope',
        title: 'Day Shift',
        time: '08:00 — 16:00 (8h)',
        role: 'Lead Clinician',
        status: 'available',
        durationHours: 8,
        scheduledAt: now,
      },
      {
        id: 's4',
        facilityId: 'northside',
        department: 'Pediatrics',
        deptIcon: 'child_care',
        title: 'Night Shift',
        time: '19:00 — 07:00 (12h)',
        role: 'Support Staff',
        status: 'available',
        urgent: true,
        durationHours: 12,
        scheduledAt: now,
      },
    ],
  })

  await prisma.patient.createMany({
    data: [
      { id: 'p1', name: 'John Doe', room: '402', status: 'Critical', medsDue: 0 },
      { id: 'p2', name: 'Emily Carter', room: '215', status: 'Stable', medsDue: 0 },
      { id: 'p3', name: 'Robert Hayes', room: '118', status: 'Observation', medsDue: 0 },
    ],
  })

  await prisma.medication.createMany({
    data: [
      {
        id: 'm1',
        patientId: 'p1',
        name: 'Lisinopril',
        dose: '10mg PO',
        schedule: '08:00 AM',
        status: 'due',
        priority: true,
      },
      {
        id: 'm2',
        patientId: 'p1',
        name: 'Furosemide',
        dose: '40mg IV',
        schedule: '08:00 AM',
        status: 'due',
      },
      {
        id: 'm3',
        patientId: 'p1',
        name: 'Atorvastatin',
        dose: '20mg PO',
        schedule: '08:00 PM',
        status: 'upcoming',
      },
      {
        id: 'm4',
        patientId: 'p2',
        name: 'Metformin',
        dose: '500mg PO',
        schedule: '08:00 AM',
        status: 'due',
      },
    ],
  })

  await prisma.staffMember.createMany({
    data: [
      { id: 'st1', name: 'Dr. Sarah Jenkins', role: 'Senior Clinician', dept: 'Pediatrics', status: 'On Shift', credentials: 'Valid' },
      { id: 'st2', name: 'James Porter', role: 'Registered Nurse', dept: 'ICU', status: 'On Call', credentials: 'Valid' },
      { id: 'st3', name: 'Maria Santos', role: 'Charge Nurse', dept: 'ER', status: 'Active', credentials: 'Pending' },
      { id: 'st4', name: 'David Kim', role: 'Physician Assistant', dept: 'Surgery', status: 'Off Duty', credentials: 'Valid' },
    ],
  })
}
