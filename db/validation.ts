import { createInsertSchema, createSelectSchema } from "drizzle-orm/zod";
import { guestbookEntries } from "@/db/schema";
import { z } from "zod";

// Auto-generate Zod schemas from Drizzle table
export const insertGuestbookEntrySchema = createInsertSchema(
  guestbookEntries,
  // For internationalization, we can provide custom error messages using zod error maps
  // or just set the locale, e.g. z.config(de())
  { message: (schema) => schema.min(50) }
);

// For output validation, if needed
export const selectGuestbookEntrySchema = createSelectSchema(guestbookEntries);

// TypeScript types inferred from schemas
export type InsertGuestbookEntry = z.infer<typeof insertGuestbookEntrySchema>;
export type SelectGuestbookEntry = z.infer<typeof selectGuestbookEntrySchema>;
