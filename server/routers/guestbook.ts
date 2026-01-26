import { router, publicProcedure } from "@/server/trpc";
import { guestbookEntries } from "@/db/schema";
import { insertGuestbookEntrySchema } from "@/db/validation";

export const guestbookRouter = router({
  createEntry: publicProcedure
    .input(insertGuestbookEntrySchema)
    .mutation(async ({ ctx, input }) => 
      ctx.db.insert(guestbookEntries).values(input).returning()),

  getAllEntries: publicProcedure
    .query(async ({ ctx }) => 
      ctx.db.select().from(guestbookEntries))
});
