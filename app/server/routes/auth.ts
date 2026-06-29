import bcrypt from 'bcryptjs'
import { Router } from 'express'
import { requireAuth, signToken } from '../middleware.js'
import { sanitizeUser } from '../data.js'
import { addActivityLog, findUserByEmail } from '../store.js'

const router = Router()

router.post('/login', async (req, res) => {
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
