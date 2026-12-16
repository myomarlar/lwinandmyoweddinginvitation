import 'server-only'

import { desc, eq } from 'drizzle-orm'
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
    .where(eq(weddingWishes.event, event))
    .orderBy(desc(weddingWishes.createdAt), desc(weddingWishes.id))
    .limit(24)

  return rows.map(toWeddingWish)
}

export async function insertWeddingWish(input: {
  event: WeddingEvent
  guestName: string
  message: string
}): Promise<WeddingWish> {
  const [row] = await db.insert(weddingWishes).values(input).returning()
  if (!row) throw new Error('Wish insert returned no row')
  return toWeddingWish(row)
}
