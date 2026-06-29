import type {
  AdminDashboardData,
  Appointment,
  AuthResponse,
  ClinicianDashboardData,
  Facility,
  LeaveRequest,
  Medication,
  Shift,
  StaffMember,
  User,
} from './types'

const TOKEN_KEY = 'care-auth-token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`/api${path}`, { ...options, headers })

  const contentType = response.headers.get('content-type') ?? ''
  const body = contentType.includes('application/json')
    ? ((await response.json().catch(() => ({}))) as { error?: string })
    : { error: response.status === 404 ? 'API not available' : `Server error (${response.status})` }

  if (!response.ok) {
    throw new ApiError(body.error ?? response.statusText, response.status)
  }

  return body as T
}

export const authApi = {
  login: (email: string, password: string) =>
    api<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (name: string, email: string, password: string, role: User['role']) =>
    api<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, role }),
    }),
  me: () => api<{ user: User }>('/auth/me'),
  logout: () => api<{ ok: boolean }>('/auth/logout', { method: 'POST' }),
}

export const dataApi = {
  publicStats: () => api<import('./types').PublicStats>('/public/stats'),
  adminDashboard: () => api<AdminDashboardData>('/dashboard/admin'),
  clinicianDashboard: () => api<ClinicianDashboardData>('/dashboard/clinician'),
  facilities: () => api<{ facilities: Facility[] }>('/facilities'),
  facility: (id: string) => api<{ facility: Facility }>(`/facilities/${id}`),
  shifts: () => api<{ shifts: Shift[] }>('/shifts'),
  bookShift: (id: string) => api<{ shift: Shift }>(`/shifts/${id}/book`, { method: 'POST' }),
  cancelShift: (id: string) => api<{ shift: Shift }>(`/shifts/${id}/cancel`, { method: 'POST' }),
  medications: (patientId: string) =>
    api<{ medications: Medication[] }>(`/patients/${patientId}/medications`),
  administerMedication: (id: string) =>
    api<{ medication: Medication }>(`/medications/${id}/administer`, { method: 'POST' }),
  activityLogs: () =>
    api<{ logs: import('./types').ActivityLog[]; stats: import('./types').ActivityLogStats }>(
      '/activity-logs',
    ),
  staff: () => api<{ staff: StaffMember[]; stats: import('./types').StaffStats }>('/staff'),
  analytics: () => api<import('./types').AnalyticsSummary>('/analytics'),
  providers: () => api<{ providers: import('./types').Provider[] }>('/providers'),
  appointments: () => api<{ appointments: Appointment[] }>('/appointments'),
  createAppointment: (input: {
    doctor: string
    department: string
    type: 'In-Person' | 'Telehealth'
    date: string
    time: string
    avatar?: string
  }) =>
    api<{ appointment: Appointment }>('/appointments', {
      method: 'POST',
      body: JSON.stringify(input),
    }),
  leaveRequests: () => api<{ requests: LeaveRequest[] }>('/leave-requests'),
  createLeaveRequest: (dates: string, type: string) =>
    api<{ request: LeaveRequest }>('/leave-requests', {
      method: 'POST',
      body: JSON.stringify({ dates, type }),
    }),
}

export function homePathForRole(role: User['role']) {
  switch (role) {
    case 'admin':
      return '/admin'
    case 'clinician':
      return '/clinician'
    case 'patient':
      return '/patient'
  }
}
