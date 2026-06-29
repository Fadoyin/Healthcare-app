import { copyFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { connectDatabase, prisma } from './db.js'
import { isDatabaseSeeded, seedDatabase } from './store.js'

export async function prepareVercelDatabase(appRoot: string) {
  const bundledDb = path.join(appRoot, 'prisma', 'dev.db')
  const tmpDb = '/tmp/dev.db'

  if (!existsSync(bundledDb)) {
    throw new Error(
      'Database bundle missing. Ensure Vercel build runs prisma db push before deploy.',
    )
  }

  if (!existsSync(tmpDb)) {
    copyFileSync(bundledDb, tmpDb)
  }

  process.env.DATABASE_URL = 'file:/tmp/dev.db'
  await connectDatabase()

  if (!(await isDatabaseSeeded())) {
    await seedDatabase()
  }
}

export async function disconnectVercelDatabase() {
  await prisma.$disconnect()
}
