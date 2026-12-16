'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { insertWeddingWish } from '@/lib/wedding-wishes'
import { isWeddingModerator } from '@/lib/wedding-moderation-auth'
import { db } from '@/lib/db'
import { weddingWishes } from '@/lib/db/schema'
import type { WeddingEvent } from '@/lib/wedding-wishes-types'
import { and, eq, inArray } from 'drizzle-orm'
import { getWeddingWishOwnerToken, hashWeddingWishOwnerToken } from '@/lib/wedding-wish-owner'

const wishSchema = z.object({
  event: z.enum(['yangon', 'reception']),
  guestName: z.string().trim().min(1).max(80),
  message: z.string().trim().min(1).max(500),
  website: z.string().max(200),
})

export async function createWeddingWish(input: unknown) {
  const parsed = wishSchema.safeParse(input)
  if (!parsed.success) return { ok: false as const }

  if (parsed.data.website.trim()) return { ok: true as const, wish: null }

  const ownerToken = await getWeddingWishOwnerToken(true)
  if (!ownerToken) return { ok: false as const }

  const wish = await insertWeddingWish({
    event: parsed.data.event as WeddingEvent,
    guestName: parsed.data.guestName,
    message: parsed.data.message,
    ownerTokenHash: hashWeddingWishOwnerToken(ownerToken),
  })

  revalidatePath('/yangon')
  revalidatePath('/mawlamyinekyun')
  return { ok: true as const, wish: { ...wish, isOwner: true } }
}

export async function loginModerator(_previousState: { error: string | null }, formData: FormData) {
  const password = formData.get('password')
  if (typeof password !== 'string' || password.length < 32) {
    return { error: 'Enter the moderation secret (at least 32 characters).' }
  }

  const { createModeratorSession } = await import('@/lib/wedding-moderation-auth')
  if (!(await createModeratorSession(password))) {
    return { error: 'The moderation secret was not accepted or is not configured.' }
  }

  redirect('/moderation')
}

export async function logoutModerator() {
  const { clearModeratorSession } = await import('@/lib/wedding-moderation-auth')
  await clearModeratorSession()
  redirect('/moderation')
}

const editWishSchema = z.object({
  id: z.number().int().positive(),
  guestName: z.string().trim().min(1).max(80),
  message: z.string().trim().min(1).max(500),
})

export async function editWeddingWish(input: unknown) {
  if (!(await isWeddingModerator())) return { ok: false as const, error: 'Your moderator session has expired. Sign in again.' }

  const parsed = editWishSchema.safeParse(input)
  if (!parsed.success) return { ok: false as const, error: 'Enter a name and message within the allowed limits.' }

  const [updated] = await db
    .update(weddingWishes)
    .set({ guestName: parsed.data.guestName, message: parsed.data.message })
    .where(and(eq(weddingWishes.id, parsed.data.id), inArray(weddingWishes.status, ['approved', 'pending'])))
    .returning({ id: weddingWishes.id })

  if (!updated) return { ok: false as const, error: 'This wish no longer exists.' }

  revalidatePath('/moderation')
  revalidatePath('/yangon')
  revalidatePath('/mawlamyinekyun')
  return { ok: true as const }
}

export async function deleteWeddingWish(id: unknown) {
  if (!(await isWeddingModerator())) return { ok: false as const, error: 'Your moderator session has expired. Sign in again.' }

  const validId = z.number().int().positive().safeParse(id)
  if (!validId.success) return { ok: false as const, error: 'Invalid wish.' }

  const [deleted] = await db
    .delete(weddingWishes)
    .where(and(eq(weddingWishes.id, validId.data), inArray(weddingWishes.status, ['approved', 'pending'])))
    .returning({ id: weddingWishes.id })

  if (!deleted) return { ok: false as const, error: 'This wish no longer exists.' }

  revalidatePath('/moderation')
  revalidatePath('/yangon')
  revalidatePath('/mawlamyinekyun')
  return { ok: true as const }
}
