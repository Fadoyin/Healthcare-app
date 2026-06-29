import cors from 'cors'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import authRoutes from './routes/auth.js'
import apiRoutes from './routes/api.js'
import { connectDatabase } from './db.js'
import { getPublicStats, isDatabaseSeeded, seedDatabase } from './store.js'
import { prepareVercelDatabase } from './vercel-db.js'

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

let ready: Promise<void> | null = null

async function prepareDatabase() {
  if (process.env.VERCEL) {
    await prepareVercelDatabase(appRoot)
    return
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
    res.json({
      status: 'ok',
      service: 'CareCommand API',
      database: process.env.VERCEL ? 'sqlite-vercel' : 'sqlite',
    })
  })

  app.get('/api/public/stats', async (_req, res) => {
    res.json(await getPublicStats())
  })

  app.use('/api/auth', authRoutes)
  app.use('/api', apiRoutes)

  app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('API error:', err)
    res.status(500).json({ error: err.message || 'Internal server error' })
  })

  return app
}
