import 'server-only'

import { and, desc, eq, inArray } from 'drizzle-orm'
import { db } from '@/lib/db'
import { weddingWishes } from '@/lib/db/schema'
import type { WeddingEvent, WeddingWish } from '@/lib/wedding-wishes-types'

function toWeddingWish(row: typeof weddingWishes.$inferSelect): WeddingWish {
  return {
    id: row.id,
    event: row.event as WeddingEvent,
    guestName: row.guestName,
    message: row.message,
    createdAt: row.createdAt.toISOString(),
  }
}

export async function getWeddingWishes(event: WeddingEvent): Promise<WeddingWish[]> {
  const rows = await db
    .select()
    .from(weddingWishes)
    .where(and(eq(weddingWishes.event, event), inArray(weddingWishes.status, ['approved', 'pending'])))
    .orderBy(desc(weddingWishes.createdAt), desc(weddingWishes.id))
    .limit(24)

  return rows.map(toWeddingWish)
}

export async function getManageableWeddingWishes(): Promise<WeddingWish[]> {
  const rows = await db
    .select()
    .from(weddingWishes)
    .where(inArray(weddingWishes.status, ['approved', 'pending']))
    .orderBy(desc(weddingWishes.createdAt), desc(weddingWishes.id))
    .limit(100)

  return rows.map(toWeddingWish)
}

export async function insertWeddingWish(input: {
  event: WeddingEvent
  guestName: string
  message: string
}): Promise<WeddingWish> {
  const [row] = await db.insert(weddingWishes).values({ ...input, status: 'approved' }).returning()
  if (!row) throw new Error('Wish insert returned no row')
  return toWeddingWish(row)
}
