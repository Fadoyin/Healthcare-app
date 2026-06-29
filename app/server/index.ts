import { createApp } from './app.js'

const PORT = Number(process.env.PORT ?? 3002)

async function main() {
  const app = await createApp()

  app.listen(PORT, () => {
    console.log(`CareCommand API running on http://localhost:${PORT}`)
  })
}

main().catch((error) => {
  console.error('Failed to start server:', error)
  process.exit(1)
})
