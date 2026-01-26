# One Schema to Rule Them All

**End-to-End Type Safety with Drizzle, Zod and tRPC**

A lightning talk demo for ZurichJS showcasing how one database schema flows through your entire stack - from database to validation to API to UI - with zero code generation.

## The Stack

This project demonstrates how to achieve full-stack type safety using:

- **[Drizzle ORM](https://orm.drizzle.team/)** - Type-safe database schema with libSQL
- **[drizzle-orm/zod](https://orm.drizzle.team/docs/zod)** - Auto-generate Zod schemas from Drizzle tables (integrated in Drizzle)
- **[tRPC](https://trpc.io/)** - End-to-end type-safe APIs
- **[TanStack Query (React Query)](https://tanstack.com/query)** - Type-safe data fetching
- **[react-hook-form](https://react-hook-form.com/)** - Type-safe form handling
- **[Zod v4](https://zod.dev/)** - Runtime validation with TypeScript types
- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[libSQL](https://turso.tech/libsql)** - SQLite-compatible database

## The Type-Safety Flow 🔄

### 1. Database Schema (Source of Truth)

```typescript
export const guestbookEntries = sqliteTable("guestbook_entries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name", { length: 50 }).notNull(),
  message: text("message", { length: 500 }).notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
```

### 2. Auto-Generated Zod Schemas

```typescript
import { createInsertSchema } from "drizzle-orm/zod";

export const insertGuestbookEntrySchema = createInsertSchema(
  guestbookEntries, 
  { message: (schema) => schema.min(50) }
);

export type InsertGuestbookEntry = z.infer<typeof insertGuestbookEntrySchema>;
```

### 3. Type-Safe tRPC Router

```typescript
export const guestbookRouter = router({
  createEntry: publicProcedure
    .input(insertGuestbookEntrySchema)
    .mutation(async ({ ctx, input }) => 
      ctx.db.insert(guestbookEntries).values(input).returning()),

  getAllEntries: publicProcedure
    .query(async ({ ctx }) => 
      ctx.db.select().from(guestbookEntries))
});
```

### 4. Type-Safe Data Fetching

```typescript
const { data: entries } = trpc.guestbook.getAll.useQuery();
```

### 5. Type-Safe Form

```typescript
const formSchema = insertGuestbookEntrySchema.omit({ id: true, createdAt: true });
type FormData = z.infer<typeof formSchema>;

const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
  resolver: zodResolver(formSchema),
});

const create = trpc.guestbook.create.useMutation();
```

## Key Benefits

- ✅ **Single Source of Truth** - Database schema defines everything
- ✅ **Database-Level Constraints** - Length limits enforced at DB level
- ✅ **Same Validation** - Identical Zod schemas on frontend and backend
- ✅ **Full Autocomplete** - TypeScript knows all types from DB to UI
- ✅ **Refactoring Safety** - Change schema, TypeScript catches all issues
- ✅ **No Code Generation** - Types are inferred automatically

## Getting Started

### Prerequisites

- Node.js 24+
- pnpm

### Installation

```bash
# Install dependencies
pnpm install

# Push database schema
pnpm run db:push

# Start development server
pnpm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Database Commands

```bash
# Push schema directly (for development)
pnpm run db:push

# Generate migrations
pnpm run db:generate

# Open Drizzle Studio (database GUI)
pnpm run db:studio
```

## Presentation

This repository includes a **Slidev presentation** (`slides.md`) for the ZurichJS February 2026 talk.

### Slide Commands

```bash
# Run slides locally
pnpm run slides

# Build for deployment
pnpm run slides:build

# Export to PDF
pnpm run slides:export
```
