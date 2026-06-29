import { isDatabaseSeeded, seedDatabase } from '../server/store.js'

async function main() {
  if (await isDatabaseSeeded()) {
    console.log('Database already seeded, skipping.')
    return
  }

  await seedDatabase()
  console.log('Database seeded successfully.')
}

main()
  .catch((error) => {
    console.error('Seed failed:', error)
    process.exit(1)
  })
