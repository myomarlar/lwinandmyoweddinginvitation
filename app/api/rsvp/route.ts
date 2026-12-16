import { NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { weddingRsvps } from '@/lib/db/schema'

const rsvpSchema = z.object({
  event: z.enum(['yangon', 'reception']),
  name: z.string().trim().min(1).max(80),
  guests: z.number().int().min(1).max(4),
  attending: z.boolean(),
})

export async function POST(request: Request) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const parsed = rsvpSchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid RSVP details' }, { status: 400 })
  }

  try {
    await db.insert(weddingRsvps).values({
      event: parsed.data.event,
      guestName: parsed.data.name,
      guestCount: parsed.data.guests,
      attending: parsed.data.attending,
    })
    return NextResponse.json({ ok: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Unable to save RSVP' }, { status: 500 })
  }
}
