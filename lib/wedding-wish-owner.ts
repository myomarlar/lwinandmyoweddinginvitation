import 'server-only'

import { createHash, randomBytes } from 'node:crypto'
import { cookies } from 'next/headers'

const ownerCookieName = 'wedding-wish-owner'

export async function getWeddingWishOwnerToken(createIfMissing = false) {
  const cookieStore = await cookies()
  const existingToken = cookieStore.get(ownerCookieName)?.value
  if (existingToken) return existingToken
  if (!createIfMissing) return null

  const token = randomBytes(32).toString('hex')
  cookieStore.set(ownerCookieName, token, {
    httpOnly: true,
    secure: true,
    sameSite: process.env.NODE_ENV === 'development' ? 'none' : 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  })
  return token
}

export function hashWeddingWishOwnerToken(token: string) {
  return createHash('sha256').update(token).digest('hex')
}
