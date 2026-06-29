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
}): ActivityLog {
  return {
    id: row.id,
    type: row.type,
    user: row.user,
    action: row.action,
    timestamp: row.timestamp,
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

export async function getFacilities() {
  const rows = await prisma.facility.findMany({ orderBy: { name: 'asc' } })
  return rows.map(mapFacility)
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
  const log = await prisma.activityLog.create({
    data: {
      id: `a${Date.now()}`,
      type: entry.type,
      user: entry.user,
      action: entry.action,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      severity: entry.severity,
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
  return prisma.patient.findMany({ orderBy: { room: 'asc' } })
}

export async function isDatabaseSeeded() {
  const count = await prisma.user.count()
  return count > 0
}

export async function seedDatabase() {
  const seeds = [
    {
      id: 'u1',
      email: 'admin@carecommand.com',
      password: 'admin123',
      role: 'admin' as const,
      name: 'Admin User',
      avatar: AVATAR_ADMIN,
      title: 'Regional Administrator',
    },
    {
      id: 'u2',
      email: 'clinician@careflow.com',
      password: 'clinician123',
      role: 'clinician' as const,
      name: 'Dr. Sarah Jenkins',
      avatar: AVATAR_CLINICIAN,
      title: 'Senior Clinician · Pediatrics',
    },
    {
      id: 'u3',
      email: 'patient@careflow.com',
      password: 'patient123',
      role: 'patient' as const,
      name: 'Sarah Mitchell',
      avatar: AVATAR_PATIENT,
      title: 'Patient',
    },
  ]

  for (const seed of seeds) {
    await prisma.user.create({
      data: {
        id: seed.id,
        email: seed.email.toLowerCase(),
        passwordHash: await bcrypt.hash(seed.password, 10),
        name: seed.name,
        role: seed.role,
        avatar: seed.avatar,
        title: seed.title,
      },
    })
  }

  await prisma.facility.createMany({
    data: [
      {
        id: 'northside',
        name: 'Northside Medical Center',
        location: 'Chicago, IL',
        status: 'Active',
        occupancy: 92,
        openShifts: 12,
        incidentRate: -0.2,
        incidentTrend: 'down',
      },
      {
        id: 'westside',
        name: 'Westside Wellness Wing',
        location: 'Oak Park, IL',
        status: 'Active',
        occupancy: 78,
        openShifts: 4,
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

  await prisma.shift.createMany({
    data: [
      {
        id: 's1',
        department: 'Emergency Dept (ER)',
        deptIcon: 'emergency',
        title: 'Night Shift',
        time: '19:00 — 07:00 (12h)',
        role: 'Senior Staff Nurse',
        status: 'confirmed',
        assignedBy: 'Head Nurse',
        bookedById: 'u2',
      },
      {
        id: 's2',
        department: 'ICU - Unit A',
        deptIcon: 'monitor_heart',
        title: 'Day Shift',
        time: '07:00 — 19:00 (12h)',
        role: 'Registered Nurse',
        status: 'available',
      },
      {
        id: 's3',
        department: 'Surgery - Theatre 4',
        deptIcon: 'stethoscope',
        title: 'Day Shift',
        time: '08:00 — 16:00 (8h)',
        role: 'Lead Clinician',
        status: 'available',
      },
      {
        id: 's4',
        department: 'Pediatrics',
        deptIcon: 'child_care',
        title: 'Night Shift',
        time: '19:00 — 07:00 (12h)',
        role: 'Support Staff',
        status: 'available',
        urgent: true,
      },
    ],
  })

  await prisma.patient.createMany({
    data: [
      { id: 'p1', name: 'John Doe', room: '402', status: 'Critical', medsDue: 3 },
      { id: 'p2', name: 'Emily Carter', room: '215', status: 'Stable', medsDue: 1 },
      { id: 'p3', name: 'Robert Hayes', room: '118', status: 'Observation', medsDue: 2 },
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
    ],
  })

  await prisma.activityLog.createMany({
    data: [
      {
        id: 'a1',
        type: 'Clinical',
        user: 'Dr. Sarah Jenkins',
        action: 'Updated medication order for John Doe',
        timestamp: '08:42 AM',
        severity: 'normal',
      },
      {
        id: 'a2',
        type: 'System',
        user: 'System',
        action: 'Automated vitals sync completed — Ward B',
        timestamp: '08:30 AM',
        severity: 'normal',
      },
      {
        id: 'a3',
        type: 'Admin',
        user: 'Admin User',
        action: 'Modified shift schedule for ICU Unit A',
        timestamp: '07:55 AM',
        severity: 'normal',
      },
      {
        id: 'a4',
        type: 'Error',
        user: 'System',
        action: 'Failed wristband scan — retry required',
        timestamp: '07:12 AM',
        severity: 'error',
      },
    ],
  })

  await prisma.leaveRequest.createMany({
    data: [
      { id: 'l1', userId: 'u2', dates: 'Dec 23–27, 2024', type: 'Annual Leave', status: 'Approved' },
      { id: 'l2', userId: 'u2', dates: 'Jan 15, 2025', type: 'Personal Day', status: 'Pending' },
      { id: 'l3', userId: 'u2', dates: 'Feb 3–5, 2025', type: 'Study Leave', status: 'Rejected' },
    ],
  })

  await prisma.appointment.createMany({
    data: [
      {
        id: 'ap1',
        patientId: 'u3',
        doctor: 'Dr. Julian Thorne',
        department: 'Cardiology Department',
        type: 'InPerson',
        date: 'Oct 24, 2023',
        time: '10:30 AM',
        avatar:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuB8C91TVpvvsyE4D8tB-I1HO0T5QBms-1uAu3AMa1tPBFfnxiN7ptuP01zxW2rjCRUGlAGJuWYCPFcmoK0iVlYKoetbRvSrPR2miLbbq_qFHxykvvY6PMqRhW7Bq2SVhX1K9HjEX8ka-N34jJsfZ_O40rzquxUnLUi0Prvwdc9iWSjh97bc33XoiQADT5V1SW2E7YvmfjpwB7VXw4WBkIhZOFabbfFBdk1jT-FwVbF70xVgJD_pQUJP11nKvbvAIIc-RW5xAPFQex0',
      },
      {
        id: 'ap2',
        patientId: 'u3',
        doctor: 'Dr. Elena Rodriguez',
        department: 'Primary Care',
        type: 'Telehealth',
        date: 'Oct 28, 2023',
        time: '02:15 PM',
        avatar:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBI4whqxh5NVq4mZkwcc1ZK87FGqyNfmM88dFnVLl_wVfv-JYwWk87nPmCfF4tfvXbXwVHl8vpkrSW167sEvhSwHPnNHKGpqH22mhjMfL6d2WwvZam_PsaOkdJDkqv0EswQnZImB6qZvh0zvoeGYqBBnZF5fCqczDrwEEpf0bYlpNxHcwajCqoCmeS_4LYw-Q5p2238X71fhr9xWMpiSfYK9BGJxk_MHYjeiDr97oWq8UGV745nf2nD5LsrBsQ2fPD0Id0hGnvGLXU',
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
