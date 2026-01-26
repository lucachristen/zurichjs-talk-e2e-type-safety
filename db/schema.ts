import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const guestbookEntries = sqliteTable("guestbook_entries", {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text({ length: 50 }).notNull(),
  message: text({ length: 500 }).notNull(),
  createdAt: text().notNull().default(sql`CURRENT_TIMESTAMP`),
});