export type UserRole = 'admin' | 'clinician' | 'patient'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar: string
  title: string
}

export interface AuthResponse {
  token: string
  user: User
}

export interface Facility {
  id: string
  name: string
  location: string
  status: 'Active' | 'Maintenance'
  occupancy: number
  openShifts: number
  incidentRate: number
  incidentTrend: 'up' | 'down'
}

export interface Shift {
  id: string
  department: string
  deptIcon: string
  title: string
  time: string
  role: string
  status: 'confirmed' | 'available'
  assignedBy?: string
  urgent?: boolean
  bookedBy?: string
}

export interface Medication {
  id: string
  patientId: string
  name: string
  dose: string
  schedule: string
  status: 'due' | 'administered' | 'upcoming'
  priority?: boolean
  administeredAt?: string
  administeredBy?: string
}

export interface ActivityLog {
  id: string
  type: string
  user: string
  action: string
  timestamp: string
  severity: 'normal' | 'error'
}

export interface Appointment {
  id: string
  patientId: string
  doctor: string
  department: string
  type: 'In-Person' | 'Telehealth'
  date: string
  time: string
  avatar: string
}

export interface LeaveRequest {
  id: string
  userId: string
  dates: string
  type: string
  status: 'Approved' | 'Pending' | 'Rejected'
}

export interface DashboardMetric {
  label: string
  value: string
  change: string
  icon: string
  tone: 'primary' | 'secondary' | 'error'
}

export interface UrgentAction {
  id: string
  severity: 'critical' | 'info'
  icon: string
  title: string
  description: string
}

export interface AdminDashboardData {
  metrics: DashboardMetric[]
  urgentActions: UrgentAction[]
  facilities: Facility[]
}

export interface ClinicianDashboardData {
  patients: { id: string; name: string; room: string; status: string; medsDue: number }[]
  stats: { label: string; value: string; icon: string }[]
  weeklyHours: number
}

export interface Provider {
  id: string
  name: string
  specialty: string
  avatar: string
  department: string
}

export interface PublicStats {
  facilities: number
  activeStaff: number
  patients: number
  openShifts: number
}

export interface StaffStats {
  activeStaff: number
  onCall: number
  pendingCredentials: number
  staffRatio: string
}

export interface ActivityLogStats {
  last24h: number
  integrity: number
}

export interface AnalyticsSummary {
  avgOccupancy: string
  peakLoad: string
  openShifts30d: string
  monthlyOccupancy: number[]
}

export interface StaffMember {
  id: string
  name: string
  role: string
  dept: string
  status: string
  credentials: string
}
