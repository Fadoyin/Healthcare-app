import bcrypt from 'bcryptjs'
import cors from 'cors'
import express from 'express'
import authRoutes from './routes/auth.js'
import apiRoutes from './routes/api.js'
import { AVATAR_ADMIN, AVATAR_CLINICIAN, AVATAR_PATIENT, users } from './data.js'

const PORT = Number(process.env.PORT ?? 3002)

async function seedUsers() {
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
    users.push({
      ...seed,
      passwordHash: await bcrypt.hash(seed.password, 10),
    })
  }
}

async function main() {
  await seedUsers()

  const app = express()
  app.use(cors())
  app.use(express.json())

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'CareCommand API' })
  })

  app.use('/api/auth', authRoutes)
  app.use('/api', apiRoutes)

  app.listen(PORT, () => {
    console.log(`CareCommand API running on http://localhost:${PORT}`)
  })
}

main()
