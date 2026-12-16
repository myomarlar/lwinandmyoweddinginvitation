'use server'

import { z } from 'zod'
import { insertWeddingWish } from '@/lib/wedding-wishes'
import type { WeddingEvent } from '@/lib/wedding-wishes-types'

const wishSchema = z.object({
  event: z.enum(['yangon', 'reception']),
  guestName: z.string().trim().min(1).max(80),
  message: z.string().trim().min(1).max(500),
  website: z.string().max(200),
})

export async function createWeddingWish(input: unknown) {
  const parsed = wishSchema.safeParse(input)
  if (!parsed.success) return { ok: false as const }

  // Hidden honeypot submissions are reported as accepted without storing content.
  if (parsed.data.website.trim()) return { ok: true as const }

  const wish = await insertWeddingWish({
    event: parsed.data.event as WeddingEvent,
    guestName: parsed.data.guestName,
    message: parsed.data.message,
  })

  return { ok: true as const, wish }
}
