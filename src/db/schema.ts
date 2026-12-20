import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export * from './auth-schema'

export const productEnquiries = sqliteTable('product_enquiries', {
  id: text('id').primaryKey().notNull(),
  reference: text('reference').notNull().unique(),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  town: text('town').notNull(),
  quantity: integer('quantity').notNull(),
  note: text('note').notNull().default(''),
  consent: integer('consent', { mode: 'boolean' }).notNull().default(true),
  status: text('status').notNull().default('new'),
  createdAt: text('created_at').notNull(),
})
