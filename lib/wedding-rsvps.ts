import 'server-only'

import { desc } from 'drizzle-orm'
import { db } from '@/lib/db'
import { weddingRsvps } from '@/lib/db/schema'
import { isWeddingModerator } from '@/lib/wedding-moderation-auth'

export type WeddingRsvp = {
  id: number
  event: 'yangon' | 'reception'
  guestName: string
  guestCount: number
  attending: boolean
  createdAt: string
}

export async function getManageableWeddingRsvps(): Promise<WeddingRsvp[]> {
  if (!(await isWeddingModerator())) throw new Error('Unauthorized RSVP access')

  const rows = await db
    .select()
    .from(weddingRsvps)
    .orderBy(desc(weddingRsvps.createdAt), desc(weddingRsvps.id))
    .limit(500)

  return rows.map((row) => ({
    id: row.id,
    event: row.event as WeddingRsvp['event'],
    guestName: row.guestName,
    guestCount: row.guestCount,
    attending: row.attending,
    createdAt: row.createdAt.toISOString(),
  }))
}
