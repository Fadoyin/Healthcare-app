import type { VercelRequest, VercelResponse } from '@vercel/node'
import type { Express } from 'express'
import { createApp } from '../app/server/app.js'

let appPromise: Promise<Express> | null = null

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    if (!appPromise) {
      appPromise = createApp()
    }

    const app = await appPromise
    return app(req, res)
  } catch (error) {
    console.error('Serverless handler failed:', error)
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Server failed to start',
    })
  }
}
