import type { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import type { UserRole } from '../src/api/types.js'
import { sanitizeUser } from './data.js'
import { findUserById } from './store.js'

const JWT_SECRET = process.env.JWT_SECRET ?? 'carecommand-dev-secret-change-in-production'

export interface AuthPayload {
  userId: string
  role: UserRole
}

declare global {
  namespace Express {
    interface Request {
      auth?: AuthPayload
      user?: ReturnType<typeof sanitizeUser>
    }
  }
}

export function signToken(payload: AuthPayload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '8h' })
}

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' })
    return
  }

  try {
    const payload = jwt.verify(header.slice(7), JWT_SECRET) as AuthPayload
    const user = await findUserById(payload.userId)
    if (!user) {
      res.status(401).json({ error: 'User not found' })
      return
    }
    req.auth = payload
    req.user = sanitizeUser(user)
    next()
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}

export function requireRole(...roles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.auth || !roles.includes(req.auth.role)) {
      res.status(403).json({ error: 'Insufficient permissions' })
      return
    }
    next()
  }
}
