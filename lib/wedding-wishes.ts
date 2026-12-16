import 'server-only'

import { and, desc, eq, inArray } from 'drizzle-orm'
import { getWeddingWishOwnerToken, hashWeddingWishOwnerToken } from '@/lib/wedding-wish-owner'
import { db } from '@/lib/db'
import { weddingWishes } from '@/lib/db/schema'
import type { WeddingEvent, WeddingWish } from '@/lib/wedding-wishes-types'

function toWeddingWish(row: typeof weddingWishes.$inferSelect, ownerTokenHash?: string): WeddingWish {
  return {
    id: row.id,
    event: row.event as WeddingEvent,
    guestName: row.guestName,
    message: row.message,
    createdAt: row.createdAt.toISOString(),
    isOwner: Boolean(ownerTokenHash && row.ownerTokenHash === ownerTokenHash),
  }
}

export async function getWeddingWishes(event?: WeddingEvent): Promise<WeddingWish[]> {
  const ownerToken = await getWeddingWishOwnerToken()
  const ownerTokenHash = ownerToken ? hashWeddingWishOwnerToken(ownerToken) : undefined
  const rows = await db
    .select()
    .from(weddingWishes)
    .where(event
      ? and(eq(weddingWishes.event, event), inArray(weddingWishes.status, ['approved', 'pending']))
      : inArray(weddingWishes.status, ['approved', 'pending']))
    .orderBy(desc(weddingWishes.createdAt), desc(weddingWishes.id))
    .limit(24)

  return rows.map((row) => toWeddingWish(row, ownerTokenHash))
}

export async function getManageableWeddingWishes(): Promise<WeddingWish[]> {
  const rows = await db
    .select()
    .from(weddingWishes)
    .where(inArray(weddingWishes.status, ['approved', 'pending']))
    .orderBy(desc(weddingWishes.createdAt), desc(weddingWishes.id))
    .limit(100)

  return rows.map((row) => toWeddingWish(row))
}

export async function insertWeddingWish(input: {
  event: WeddingEvent
  guestName: string
  message: string
  ownerTokenHash: string
}): Promise<WeddingWish> {
  const [row] = await db.insert(weddingWishes).values({ ...input, status: 'approved' }).returning()
  if (!row) throw new Error('Wish insert returned no row')
  return toWeddingWish(row)
}
