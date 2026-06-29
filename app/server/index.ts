import cors from 'cors'
import express from 'express'
import authRoutes from './routes/auth.js'
import apiRoutes from './routes/api.js'
import { connectDatabase } from './db.js'
import { isDatabaseSeeded, seedDatabase } from './store.js'

const PORT = Number(process.env.PORT ?? 3002)

async function main() {
  await connectDatabase()

  if (!(await isDatabaseSeeded())) {
    console.log('Seeding database with demo data...')
    await seedDatabase()
  }

  const app = express()
  app.use(cors())
  app.use(express.json())

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'CareCommand API', database: 'sqlite' })
  })

  app.use('/api/auth', authRoutes)
  app.use('/api', apiRoutes)

  app.listen(PORT, () => {
    console.log(`CareCommand API running on http://localhost:${PORT}`)
  })
}

main().catch((error) => {
  console.error('Failed to start server:', error)
  process.exit(1)
})
