export const AVATAR_CLINICIAN =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDuZUYy-OHa5cKeKbOCGdVWhCIFAvSVIdAH5L4QKnQ0Eoq5kYO507gyPbKZc_VjuAcWf1sO_HlfYbBvc8gO6FnBhF8cr_lGWLRxLwxKWpuvIFoabB0O9ELyxYDQGgg9c4Gf4QTbRrP45UpLtu7kiklxbfDPnQRkpkpFbT4G4XiJVuDplCM0aQBHLVc2PJI5ZCl4eWfieF17R3PGcYc4HUGJVXhgA3Hiu23-wFBpyWgKSjQCd_TsN3Gf1NyChgilf8LxVv68HgwA0SA'

export const AVATAR_ADMIN =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCtF-CFYnq2g_za_faCQSVVXXj4Rir8F4dF2xHNFYiW7sydg7He3TY2G9MhlZaBsfJxogB5E35OsZX7erUqQLD0JTWY8rkj68AJ71t29E3q930XfM8LbfsTeNWSn08tn5H274ze-CQrVC-I55z9kQOU45slwHmbzqOFVj8zl6iEx50H9YXz1U6uOBz2KvHIuclHkCOtRHQkduaGXxwiAY_FvTWv_TFVokAEMhzGeMK3ZbTBgADNp5aOBmEHJ8ptJBTEB8QgtQHWupM'

export const MAP_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAjPZPpZllEvz5lCcyNu433Zoszjz8asbLdnUBHKnth4gXLupHCKgb-pdq3-fGGFySKuh6GHGWZNoAMBwUlh4u0vuD94KKcL78cUMhV4fM0uiP2xCtaoK8PKjy1dRwkXHlzKi6xwxOMty6f3QnkGKyFYxyr2Uzz5UxDbNwoKcUdlKTBgnWEX_SEg2i6L5ygUVwI3WmQi2XKCVF00WsAjGiagl1RdEJIgy7VvIvv9T0KA1v0sry4ZcnaflXl43t6HraBqwewKAq0FQc'

export const facilities = [
  {
    id: 'northside',
    name: 'Northside Medical Center',
    location: 'Chicago, IL',
    status: 'Active' as const,
    occupancy: 92,
    openShifts: 12,
    incidentRate: -0.2,
    incidentTrend: 'down' as const,
  },
  {
    id: 'westside',
    name: 'Westside Wellness Wing',
    location: 'Oak Park, IL',
    status: 'Active' as const,
    occupancy: 78,
    openShifts: 4,
    incidentRate: 1.1,
    incidentTrend: 'up' as const,
  },
  {
    id: 'lakeside',
    name: 'Lakeside Rehabilitation',
    location: 'Evanston, IL',
    status: 'Maintenance' as const,
    occupancy: 45,
    openShifts: 0,
    incidentRate: 0,
    incidentTrend: 'down' as const,
  },
]

export const urgentActions = [
  {
    id: '1',
    severity: 'critical' as const,
    icon: 'warning',
    title: 'Staff Shortage: Wing B',
    description: 'Northside Facility requires immediate RN coverage.',
  },
  {
    id: '2',
    severity: 'critical' as const,
    icon: 'medical_information',
    title: 'Compliance Renewal',
    description: 'Medical equipment certification expiring in 48h.',
  },
  {
    id: '3',
    severity: 'info' as const,
    icon: 'description',
    title: 'Pending Incident Report',
    description: 'Review required for Case #4829 from East Wing.',
  },
]

export const metrics = [
  { label: 'Staffing Level', value: '94.2%', change: '+2.4%', icon: 'groups', tone: 'primary' as const },
  { label: 'Open Shifts', value: '24', change: '-12 shifts', icon: 'event_busy', tone: 'error' as const },
  { label: 'Bed Occupancy', value: '88.7%', change: '+5.1%', icon: 'bed', tone: 'secondary' as const },
]

export const shifts = [
  {
    id: 's1',
    department: 'Emergency Dept (ER)',
    deptIcon: 'emergency',
    title: 'Night Shift',
    time: '19:00 — 07:00 (12h)',
    role: 'Senior Staff Nurse',
    status: 'confirmed' as const,
    assignedBy: 'Head Nurse',
  },
  {
    id: 's2',
    department: 'ICU - Unit A',
    deptIcon: 'monitor_heart',
    title: 'Day Shift',
    time: '07:00 — 19:00 (12h)',
    role: 'Registered Nurse',
    status: 'available' as const,
  },
  {
    id: 's3',
    department: 'Surgery - Theatre 4',
    deptIcon: 'stethoscope',
    title: 'Day Shift',
    time: '08:00 — 16:00 (8h)',
    role: 'Lead Clinician',
    status: 'available' as const,
  },
  {
    id: 's4',
    department: 'Pediatrics',
    deptIcon: 'child_care',
    title: 'Night Shift',
    time: '19:00 — 07:00 (12h)',
    role: 'Support Staff',
    status: 'available' as const,
    urgent: true,
  },
]

export const calendarDays = [
  { day: 'MON', date: 23 },
  { day: 'TUE', date: 24, active: true },
  { day: 'WED', date: 25 },
  { day: 'THU', date: 26 },
  { day: 'FRI', date: 27 },
  { day: 'SAT', date: 28 },
  { day: 'SUN', date: 29 },
]

export const medications = [
  {
    id: 'm1',
    name: 'Lisinopril',
    dose: '10mg PO',
    schedule: '08:00 AM',
    status: 'due' as const,
    priority: true,
  },
  {
    id: 'm2',
    name: 'Furosemide',
    dose: '40mg IV',
    schedule: '08:00 AM',
    status: 'due' as const,
  },
  {
    id: 'm3',
    name: 'Atorvastatin',
    dose: '20mg PO',
    schedule: '08:00 PM',
    status: 'upcoming' as const,
  },
]

export const activityLogs = [
  {
    id: 'a1',
    type: 'Clinical',
    user: 'Dr. Sarah Jenkins',
    action: 'Updated medication order for John Doe',
    timestamp: '08:42 AM',
    severity: 'normal' as const,
  },
  {
    id: 'a2',
    type: 'System',
    user: 'System',
    action: 'Automated vitals sync completed — Ward B',
    timestamp: '08:30 AM',
    severity: 'normal' as const,
  },
  {
    id: 'a3',
    type: 'Admin',
    user: 'Admin User',
    action: 'Modified shift schedule for ICU Unit A',
    timestamp: '07:55 AM',
    severity: 'normal' as const,
  },
  {
    id: 'a4',
    type: 'Error',
    user: 'System',
    action: 'Failed wristband scan — retry required',
    timestamp: '07:12 AM',
    severity: 'error' as const,
  },
]

export const leaveRequests = [
  { id: 'l1', dates: 'Dec 23–27, 2024', type: 'Annual Leave', status: 'Approved' as const },
  { id: 'l2', dates: 'Jan 15, 2025', type: 'Personal Day', status: 'Pending' as const },
  { id: 'l3', dates: 'Feb 3–5, 2025', type: 'Study Leave', status: 'Rejected' as const },
]

export const appointments = [
  {
    id: 'ap1',
    doctor: 'Dr. Julian Thorne',
    department: 'Cardiology Department',
    type: 'In-Person' as const,
    date: 'Oct 24, 2023',
    time: '10:30 AM',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB8C91TVpvvsyE4D8tB-I1HO0T5QBms-1uAu3AMa1tPBFfnxiN7ptuP01zxW2rjCRUGlAGJuWYCPFcmoK0iVlYKoetbRvSrPR2miLbbq_qFHxykvvY6PMqRhW7Bq2SVhX1K9HjEX8ka-N34jJsfZ_O40rzquxUnLUi0Prvwdc9iWSjh97bc33XoiQADT5V1SW2E7YvmfjpwB7VXw4WBkIhZOFabbfFBdk1jT-FwVbF70xVgJD_pQUJP11nKvbvAIIc-RW5xAPFQex0',
  },
  {
    id: 'ap2',
    doctor: 'Dr. Elena Rodriguez',
    department: 'Primary Care',
    type: 'Telehealth' as const,
    date: 'Oct 28, 2023',
    time: '02:15 PM',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBI4whqxh5NVq4mZkwcc1ZK87FGqyNfmM88dFnVLl_wVfv-JYwWk87nPmCfF4tfvXbXwVHl8vpkrSW167sEvhSwHPnNHKGpqH22mhjMfL6d2WwvZam_PsaOkdJDkqv0EswQnZImB6qZvh0zvoeGYqBBnZF5fCqczDrwEEpf0bYlpNxHcwajCqoCmeS_4LYw-Q5p2238X71fhr9xWMpiSfYK9BGJxk_MHYjeiDr97oWq8UGV745nf2nD5LsrBsQ2fPD0Id0hGnvGLXU',
  },
]

export const providers = [
  {
    name: 'Dr. Sarah Jenkins',
    specialty: 'Pediatrics',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBbT57RdVgkrSDgWonVEr_FDO9fbqA-2a-ktKF9e5y_si6P_JkQQe5DRNruafbs0knrl-vkhzvSRqHabRmHqFnTY7_97hfPB4pM9yOlv3fBhTNBwDFf6pvJ8U330p11ns2ZDwPlZ-zE7FWf0-coiiyCueQfHTgTRttRy7Du6xKqWv2WVSjKne1F6ilnQXpexI0LJm1lt8QuzIxEGuZLdhuT9e-BeDIE0UjGHjNjv52CnGk81qHxfxfL81QgSyRwP9mxA2pBVtlM428',
  },
  {
    name: 'Dr. Marcus Chen',
    specialty: 'Neurology',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuALvcI57wK7b4_XPcl0lbux3jtLVCxTftMHxdfcjfaQhOVAqHDW8UiDRR-gQ1TU3xeDfhgtNNOcimUvtc22iMx2_ckFeBx78UoQZUgFqKSFkqShTV_qrGCiJyHI_ufDt5yKQwDRxksYU1N03G0Jqc3dFl0EzSRvZbcSlqRyMlfAjEtY5lhFNR2KhB88pUrP481AfP7R5jT5fzlHPjCsJhlh7DYWUIPsqDUlZidStZ0DB61IPGoN6V_SdxwEPScMhaga5Xcp3Su0olA',
  },
  {
    name: 'Dr. Anita Desai',
    specialty: 'Endocrinology',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAsXGH4nDF7sXnYnTFjnQFVJB5H9-yd834v0PS9iZWl13kG7YKvz4unls6szGrd8H7DVlp9ckxygvKUE0rOU_sn1asDPTahE_6kknsOfXtgRHHLuiIff9QTxfYbLur0h3ePaq4fEPhlIQRdwBB4E-P3d4bV4qjhLPf4hM2b1i5onpY1Y5_ZPD6EsOzSLBwY3jvHE-QMOu61D69BK5-UrisTqrnqY47xRnBBwk9KF68QOQYovljwVKcBc2QqLlRDIPyiyahWkth6LQk',
  },
  {
    name: 'Dr. Robert Wilson',
    specialty: 'Dermatology',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDcqtn21SYLx19vonxK88zwu9lsLy2_gD3DKx4PRiaou1WI2XNZll5uf5SskbFqMY8KG1FBIhEPtIMxZFp1bojOShYL0xaf_t94H3CWyI40GWccP827ZQuw-VUn_u5HEspL4e8cC6ptWboLFmUqC0tJ3MX1k8cm9Sf8yVZDAyUt_NHPXPPrHrxumOXtUAsMO5KPRDn7zxD0kt1vc0zsSvCYRC6P7YZrZ3MnsI_rGoZq8Cw1T4ajxRAM8rJecnt2o5oG1sU2Jzgg-js',
  },
]

export const staffMembers = [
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
