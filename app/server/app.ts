import cors from 'cors'
import express from 'express'
import { execSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import authRoutes from './routes/auth.js'
import apiRoutes from './routes/api.js'
import { connectDatabase } from './db.js'
import { getPublicStats, isDatabaseSeeded, seedDatabase } from './store.js'

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

let ready: Promise<void> | null = null

async function prepareDatabase() {
  if (process.env.VERCEL && !process.env.DATABASE_URL) {
    process.env.DATABASE_URL = 'file:/tmp/dev.db'
  }

  if (process.env.VERCEL) {
    execSync('npx prisma db push --skip-generate', {
      cwd: appRoot,
      env: process.env,
      stdio: 'pipe',
    })
  }

  await connectDatabase()

  if (!(await isDatabaseSeeded())) {
    console.log('Initializing platform data...')
    await seedDatabase()
  }
}

export async function createApp() {
  if (!ready) {
    ready = prepareDatabase()
  }
  await ready

  const app = express()
  app.use(cors())
  app.use(express.json())

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'CareCommand API', database: 'sqlite' })
  })

  app.get('/api/public/stats', async (_req, res) => {
    res.json(await getPublicStats())
  })

  app.use('/api/auth', authRoutes)
  app.use('/api', apiRoutes)

  return app
}
