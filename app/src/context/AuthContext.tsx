import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authApi, clearToken, getToken, homePathForRole, setToken } from '../api/client'
import type { User, UserRole } from '../api/types'

interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<User>
  register: (name: string, email: string, password: string, role: UserRole) => Promise<User>
  logout: () => Promise<void>
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = getToken()
    if (!token) {
      setLoading(false)
      return
    }

    authApi
      .me()
      .then(({ user: currentUser }) => setUser(currentUser))
      .catch(() => {
        clearToken()
        setUser(null)
      })
      .finally(() => setLoading(false))
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const { token, user: loggedInUser } = await authApi.login(email, password)
    setToken(token)
    setUser(loggedInUser)
    return loggedInUser
  }, [])

  const register = useCallback(
    async (name: string, email: string, password: string, role: UserRole) => {
      const { token, user: registeredUser } = await authApi.register(name, email, password, role)
      setToken(token)
      setUser(registeredUser)
      return registeredUser
    },
    [],
  )

  const logout = useCallback(async () => {
    try {
      if (getToken()) await authApi.logout()
    } catch {
      // Clear local session even if API call fails
    } finally {
      clearToken()
      setUser(null)
    }
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      register,
      logout,
      isAuthenticated: !!user,
    }),
    [user, loading, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export function useRequireRole(...roles: UserRole[]) {
  const { user } = useAuth()
  return user && roles.includes(user.role)
}

export { homePathForRole }
