import { router } from "@/server/trpc";
import { guestbookRouter } from "@/server/routers/guestbook";

export const appRouter = router({
  guestbook: guestbookRouter,
});

export type AppRouter = typeof appRouter;
