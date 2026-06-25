import type {
  ActivityLog,
  Appointment,
  Facility,
  LeaveRequest,
  Medication,
  Shift,
  StaffMember,
  User,
} from '../src/api/types.js'

export const AVATAR_CLINICIAN =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDuZUYy-OHa5cKeKbOCGdVWhCIFAvSVIdAH5L4QKnQ0Eoq5kYO507gyPbKZc_VjuAcWf1sO_HlfYbBvc8gO6FnBhF8cr_lGWLRxLwxKWpuvIFoabB0O9ELyxYDQGgg9c4Gf4QTbRrP45UpLtu7kiklxbfDPnQRkpkpFbT4G4XiJVuDplCM0aQBHLVc2PJI5ZCl4eWfieF17R3PGcYc4HUGJVXhgA3Hiu23-wFBpyWgKSjQCd_TsN3Gf1NyChgilf8LxVv68HgwA0SA'

export const AVATAR_ADMIN =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCtF-CFYnq2g_za_faCQSVVXXj4Rir8F4dF2xHNFYiW7sydg7He3TY2G9MhlZaBsfJxogB5E35OsZX7erUqQLD0JTWY8rkj68AJ71t29E3q930XfM8LbfsTeNWSn08tn5H274ze-CQrVC-I55z9kQOU45slwHmbzqOFVj8zl6iEx50H9YXz1U6uOBz2KvHIuclHkCOtRHQkduaGXxwiAY_FvTWv_TFVokAEMhzGeMK3ZbTBgADNp5aOBmEHJ8ptJBTEB8QgtQHWupM'

export const AVATAR_PATIENT =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBpzRBgv3lrAcMHZUYJjA7oUS3C6nGc7iawzLY_GgtA-tAQlNqX96CaPOorn0AkiUlaqFORp3TZpecpaOShUSLhm4NrJtBYTGj1L5a0UUGQXK_bQaqm0_819eBFuwkxPmRq4NsC0wZTYuajYKDpHBQLO5gvj6XCX0a68GTW2UfEi6QPbDkgRCyRCMmrkY-wss8Tji8rlqkLCBMSisXaBOlxir8ADLipe3gvtEF77fY_K7M6_H5oSA9Yq40PHGtuKnQRBvivynO-2oM'

interface StoredUser extends User {
  passwordHash: string
}

export const users: StoredUser[] = []

export let facilities: Facility[] = [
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
]

export let shifts: Shift[] = [
  {
    id: 's1',
    department: 'Emergency Dept (ER)',
    deptIcon: 'emergency',
    title: 'Night Shift',
    time: '19:00 — 07:00 (12h)',
    role: 'Senior Staff Nurse',
    status: 'confirmed',
    assignedBy: 'Head Nurse',
    bookedBy: 'u2',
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
]

export let medications: Medication[] = [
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
]

export let activityLogs: ActivityLog[] = [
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
]

export let leaveRequests: LeaveRequest[] = [
  { id: 'l1', userId: 'u2', dates: 'Dec 23–27, 2024', type: 'Annual Leave', status: 'Approved' },
  { id: 'l2', userId: 'u2', dates: 'Jan 15, 2025', type: 'Personal Day', status: 'Pending' },
  { id: 'l3', userId: 'u2', dates: 'Feb 3–5, 2025', type: 'Study Leave', status: 'Rejected' },
]

export const appointments: Appointment[] = [
  {
    id: 'ap1',
    patientId: 'u3',
    doctor: 'Dr. Julian Thorne',
    department: 'Cardiology Department',
    type: 'In-Person',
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
]

export const staffMembers: StaffMember[] = [
  { id: 'st1', name: 'Dr. Sarah Jenkins', role: 'Senior Clinician', dept: 'Pediatrics', status: 'On Shift', credentials: 'Valid' },
  { id: 'st2', name: 'James Porter', role: 'Registered Nurse', dept: 'ICU', status: 'On Call', credentials: 'Valid' },
  { id: 'st3', name: 'Maria Santos', role: 'Charge Nurse', dept: 'ER', status: 'Active', credentials: 'Pending' },
  { id: 'st4', name: 'David Kim', role: 'Physician Assistant', dept: 'Surgery', status: 'Off Duty', credentials: 'Valid' },
]

export const clinicianPatients = [
  { id: 'p1', name: 'John Doe', room: '402', status: 'Critical', medsDue: 3 },
  { id: 'p2', name: 'Emily Carter', room: '215', status: 'Stable', medsDue: 1 },
  { id: 'p3', name: 'Robert Hayes', room: '118', status: 'Observation', medsDue: 2 },
]

export function sanitizeUser(user: StoredUser): User {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    avatar: user.avatar,
    title: user.title,
  }
}

export function findUserById(id: string) {
  return users.find((u) => u.id === id)
}

export function addActivityLog(entry: Omit<ActivityLog, 'id' | 'timestamp'>) {
  const log: ActivityLog = {
    ...entry,
    id: `a${Date.now()}`,
    timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
  }
  activityLogs = [log, ...activityLogs]
  return log
}
