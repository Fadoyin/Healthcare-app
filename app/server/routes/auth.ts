import bcrypt from 'bcryptjs'
import { Router } from 'express'
import type { UserRole } from '../../src/api/types.js'
import { requireAuth, signToken } from '../middleware.js'
import { sanitizeUser } from '../data.js'
import { addActivityLog, createUser, findUserByEmail } from '../store.js'

const router = Router()

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body as {
      name?: string
      email?: string
      password?: string
      role?: UserRole
    }

    if (!name?.trim() || !email?.trim() || !password || !role) {
      res.status(400).json({ error: 'Name, email, password, and role are required' })
      return
    }

    if (!['admin', 'clinician', 'patient'].includes(role)) {
      res.status(400).json({ error: 'Invalid role' })
      return
    }

    if (password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters' })
      return
    }

    const result = await createUser({
      name: name.trim(),
      email: email.trim(),
      password,
      role,
    })

    if (result.error === 'email_taken') {
      res.status(409).json({ error: 'An account with this email already exists' })
      return
    }

    const token = signToken({ userId: result.user.id, role: result.user.role })
    res.status(201).json({ token, user: sanitizeUser(result.user) })
  } catch (error) {
    console.error('Register failed:', error)
    res.status(500).json({ error: 'Could not create account. Please try again.' })
  }
})

router.post('/login', async (req, res) => {
  try {
  const { email, password } = req.body as { email?: string; password?: string }

  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required' })
    return
  }

  const user = await findUserByEmail(email)
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    res.status(401).json({ error: 'Invalid email or password' })
    return
  }

  const token = signToken({ userId: user.id, role: user.role })
  await addActivityLog({
    type: 'System',
    user: user.name,
    action: `Signed in to ${user.role} portal`,
    severity: 'normal',
  })

  res.json({ token, user: sanitizeUser(user) })
  } catch (error) {
    console.error('Login failed:', error)
    res.status(500).json({ error: 'Could not sign in. Please try again.' })
  }
})

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user })
})

router.post('/logout', requireAuth, async (req, res) => {
  await addActivityLog({
    type: 'System',
    user: req.user!.name,
    action: 'Signed out',
    severity: 'normal',
  })
  res.json({ ok: true })
})

export default router
