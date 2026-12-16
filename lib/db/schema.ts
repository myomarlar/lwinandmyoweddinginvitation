import { bigint, pgTable, text, timestamp, varchar } from 'drizzle-orm/pg-core'

export const weddingWishes = pgTable('wedding_wishes', {
  id: bigint('id', { mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(),
  event: text('event').notNull(),
  guestName: varchar('guest_name', { length: 80 }).notNull(),
  message: varchar('message', { length: 500 }).notNull(),
  status: text('status').notNull().default('pending'),
  ownerTokenHash: text('owner_token_hash'),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
})
