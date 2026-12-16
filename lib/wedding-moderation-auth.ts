import 'server-only'

import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

const cookieName = 'wedding_moderator_session'
const sessionLifetimeSeconds = 8 * 60 * 60

function getSecret() {
  const secret = process.env.WEDDING_MODERATION_SECRET
  return secret && secret.length >= 32 ? secret : null
}

function equalSecrets(left: string, right: string) {
  const leftDigest = createHash('sha256').update(left).digest()
  const rightDigest = createHash('sha256').update(right).digest()
  return timingSafeEqual(leftDigest, rightDigest)
}

function sign(timestamp: string, secret: string) {
  return createHmac('sha256', secret).update(timestamp).digest('base64url')
}

export async function createModeratorSession(password: string) {
  const secret = getSecret()
  if (!secret || !equalSecrets(password, secret)) return false

  const timestamp = String(Math.floor(Date.now() / 1000))
  const value = `${timestamp}.${sign(timestamp, secret)}`
  const cookieStore = await cookies()

  cookieStore.set(cookieName, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/moderation',
    maxAge: sessionLifetimeSeconds,
  })

  return true
}

export async function isWeddingModerator() {
  const secret = getSecret()
  if (!secret) return false

  const cookieStore = await cookies()
  const value = cookieStore.get(cookieName)?.value
  if (!value) return false

  const [timestamp, signature, ...extra] = value.split('.')
  if (!timestamp || !signature || extra.length > 0 || !/^\d+$/.test(timestamp)) return false

  const issuedAt = Number(timestamp)
  const now = Math.floor(Date.now() / 1000)
  if (!Number.isSafeInteger(issuedAt) || issuedAt > now || now - issuedAt > sessionLifetimeSeconds) return false

  return equalSecrets(signature, sign(timestamp, secret))
}

export async function clearModeratorSession() {
  const cookieStore = await cookies()
  cookieStore.set(cookieName, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/moderation',
    maxAge: 0,
  })
}
