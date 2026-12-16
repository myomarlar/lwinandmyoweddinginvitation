'use server'

import { revalidatePath } from 'next/cache'
import { and, eq, inArray } from 'drizzle-orm'
import { z } from 'zod'
import { db } from '@/lib/db'
import { weddingWishes } from '@/lib/db/schema'
import { getWeddingWishOwnerToken, hashWeddingWishOwnerToken } from '@/lib/wedding-wish-owner'

const editWishSchema = z.object({
  id: z.number().int().positive(),
  guestName: z.string().trim().min(1).max(80),
  message: z.string().trim().min(1).max(500),
})

export async function editOwnWeddingWish(input: unknown) {
  const parsed = editWishSchema.safeParse(input)
  if (!parsed.success) return { ok: false as const, error: 'Enter a name and message within the allowed limits.' }

  const ownerToken = await getWeddingWishOwnerToken()
  if (!ownerToken) return { ok: false as const, error: 'Only the guest who left this wish can edit it.' }

  const [updated] = await db
    .update(weddingWishes)
    .set({ guestName: parsed.data.guestName, message: parsed.data.message })
    .where(and(
      eq(weddingWishes.id, parsed.data.id),
      eq(weddingWishes.ownerTokenHash, hashWeddingWishOwnerToken(ownerToken)),
      inArray(weddingWishes.status, ['approved', 'pending']),
    ))
    .returning({ id: weddingWishes.id })

  if (!updated) return { ok: false as const, error: 'This wish could not be found or is not yours.' }

  revalidatePath('/yangon')
  revalidatePath('/mawlamyinekyun')
  return { ok: true as const }
}

export async function deleteOwnWeddingWish(id: unknown) {
  const validId = z.number().int().positive().safeParse(id)
  if (!validId.success) return { ok: false as const, error: 'Invalid wish.' }

  const ownerToken = await getWeddingWishOwnerToken()
  if (!ownerToken) return { ok: false as const, error: 'Only the guest who left this wish can delete it.' }

  const [deleted] = await db
    .delete(weddingWishes)
    .where(and(
      eq(weddingWishes.id, validId.data),
      eq(weddingWishes.ownerTokenHash, hashWeddingWishOwnerToken(ownerToken)),
      inArray(weddingWishes.status, ['approved', 'pending']),
    ))
    .returning({ id: weddingWishes.id })

  if (!deleted) return { ok: false as const, error: 'This wish could not be found or is not yours.' }

  revalidatePath('/yangon')
  revalidatePath('/mawlamyinekyun')
  return { ok: true as const }
}
