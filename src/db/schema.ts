import { pgTable, serial, integer, text } from 'drizzle-orm/pg-core';

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  tenantId: integer('tenant_id').notNull(),
  productName: text('product_name').notNull(),
  amount: integer('amount').notNull(),
});
