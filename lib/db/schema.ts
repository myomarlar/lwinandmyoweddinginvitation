import { bigint, boolean, integer, pgTable, text, timestamp, varchar } from 'drizzle-orm/pg-core'

export const weddingRsvps = pgTable('wedding_rsvps', {
  id: bigint('id', { mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(),
  event: text('event').notNull(),
  guestName: varchar('guest_name', { length: 80 }).notNull(),
  guestCount: integer('guest_count').notNull(),
  attending: boolean('attending').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
})

export const weddingWishes = pgTable('wedding_wishes', {
  id: bigint('id', { mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(),
  event: text('event').notNull(),
  guestName: varchar('guest_name', { length: 80 }).notNull(),
  message: varchar('message', { length: 500 }).notNull(),
  status: text('status').notNull().default('pending'),
  ownerTokenHash: text('owner_token_hash'),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
})
