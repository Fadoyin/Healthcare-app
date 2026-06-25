import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Icon } from '../ui/Icon'

export type Portal = 'admin' | 'clinician' | 'patient'

export interface NavItem {
  to: string
  label: string
  icon: string
}

export const adminNav: NavItem[] = [
  { to: '/admin', label: 'Facilities', icon: 'domain' },
  { to: '/admin/shifts', label: 'Shifts', icon: 'event_note' },
  { to: '/admin/medication', label: 'Medication', icon: 'medical_services' },
  { to: '/admin/activity', label: 'Activity', icon: 'history_edu' },
  { to: '/admin/staff', label: 'Directory', icon: 'person_search' },
]

export const clinicianNav: NavItem[] = [
  { to: '/clinician', label: 'Dashboard', icon: 'dashboard' },
  { to: '/clinician/shifts', label: 'Shifts', icon: 'calendar_today' },
  { to: '/clinician/patients', label: 'Patients', icon: 'personal_injury' },
  { to: '/clinician/logs', label: 'Logs', icon: 'history_edu' },
  { to: '/clinician/profile', label: 'Profile', icon: 'account_circle' },
]

export const patientNav: NavItem[] = [
  { to: '/patient', label: 'Home', icon: 'dashboard' },
  { to: '/patient/appointments', label: 'Appointments', icon: 'calendar_today' },
  { to: '/patient/telehealth', label: 'Telehealth', icon: 'videocam' },
  { to: '/patient/providers', label: 'Providers', icon: 'medical_services' },
]

interface TopBarProps {
  brand: string
  avatar?: string
  userName?: string
  navLinks?: { label: string; to: string }[]
  showThemeToggle?: boolean
  onThemeToggle?: () => void
  onLogout?: () => void
  theme?: 'light' | 'dark'
}

export function TopBar({
  brand,
  avatar,
  userName,
  navLinks,
  showThemeToggle = true,
  onThemeToggle,
  onLogout,
  theme,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-outline-variant bg-background px-4 md:px-8">
      <div className="flex items-center gap-4">
        {avatar && (
          <div className="h-10 w-10 overflow-hidden rounded-full border border-outline-variant">
            <img src={avatar} alt="" className="h-full w-full object-cover" />
          </div>
        )}
        <h1 className="text-headline-md font-bold text-primary">{brand}</h1>
        {userName && <span className="hidden text-body-sm text-on-surface-variant md:inline">{userName}</span>}
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        {navLinks && (
          <nav className="hidden gap-2 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-label-md transition-colors ${
                    isActive
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-highest'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}
        {showThemeToggle && onThemeToggle && (
          <button
            type="button"
            onClick={onThemeToggle}
            className="rounded-full p-2 text-on-surface-variant transition-colors hover:bg-surface-container-low"
            aria-label="Toggle theme"
          >
            <Icon name={theme === 'dark' ? 'light_mode' : 'dark_mode'} />
          </button>
        )}
        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            className="hidden rounded-lg border border-outline-variant px-3 py-1.5 text-label-md text-on-surface-variant hover:bg-surface-container-low md:inline-flex"
          >
            Sign out
          </button>
        )}
        <div className="relative cursor-pointer">
          <Icon name="notifications" className="text-primary" />
          <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-error" />
        </div>
      </div>
    </header>
  )
}

interface BottomNavProps {
  items: NavItem[]
}

export function BottomNav({ items }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 z-50 flex h-16 w-full items-center justify-around border-t border-outline-variant bg-surface-container-low px-2 pb-safe md:hidden">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to.split('/').length <= 2}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center px-3 py-1 transition-all active:scale-95 ${
              isActive
                ? 'rounded-full bg-secondary-container text-on-secondary-container'
                : 'text-on-surface-variant hover:text-secondary'
            }`
          }
        >
          <Icon name={item.icon} filled />
          <span className="text-label-sm">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

interface SideNavProps {
  items: NavItem[]
  footer?: React.ReactNode
}

export function SideNav({ items, footer }: SideNavProps) {
  return (
    <aside className="fixed left-0 top-16 hidden h-[calc(100dvh-4rem)] w-64 flex-col border-r border-outline-variant bg-surface p-4 md:flex">
      <div className="space-y-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to.split('/').filter(Boolean).length <= 1}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-2 text-body-md transition-colors ${
                isActive
                  ? 'bg-primary-container text-on-primary-container'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`
            }
          >
            <Icon name={item.icon} filled />
            {item.label}
          </NavLink>
        ))}
      </div>
      {footer && <div className="mt-auto border-t border-outline-variant pt-4">{footer}</div>}
    </aside>
  )
}

interface AppShellProps {
  brand: string
  avatar?: string
  navItems: NavItem[]
  navLinks?: { label: string; to: string }[]
  sidebarFooter?: React.ReactNode
  children: React.ReactNode
  onThemeToggle?: () => void
  theme?: 'light' | 'dark'
}

export function AppShell({
  brand,
  avatar,
  navItems,
  navLinks,
  sidebarFooter,
  children,
  onThemeToggle,
  theme,
}: AppShellProps) {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-dvh bg-background">
      <TopBar
        brand={brand}
        avatar={avatar ?? user?.avatar}
        userName={user?.name}
        navLinks={navLinks}
        onThemeToggle={onThemeToggle}
        onLogout={() => void logout()}
        theme={theme}
      />
      <SideNav items={navItems} footer={sidebarFooter} />
      <div className="md:ml-64">
        <main className="mx-auto mb-24 max-w-[1440px] p-4 md:mb-8 md:p-8">{children}</main>
      </div>
      <BottomNav items={navItems} />
    </div>
  )
}
