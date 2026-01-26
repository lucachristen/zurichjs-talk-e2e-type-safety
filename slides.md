---
theme: default
lineNumbers: true
info: |
  ## One Schema to Rule Them All
  End-to-End Type Safety with Drizzle, Zod and tRPC
drawings:
  persist: false
title: One Schema to Rule Them All
mdc: true
---

<style>
.slidev-code {
  font-size: 1.1em !important;
  line-height: 1.7 !important;
}
</style>

# One Schema to Rule Them All
## End-to-End Type Safety with Drizzle, Zod and tRPC

**Luca Christen** · ZurichJS February 2026

---
layout: center
---

# My Currently Favorite Stack 🚀

For building full-stack applications in **Next.js**

<v-clicks>

- 🗄️ **Drizzle** - TypeScript ORM
- 🦸 **Zod** - TypeScript-first schema validation with static type inference
- ⚡ **tRPC** - End-to-end type-safe APIs

</v-clicks>

<!-- 
  - drizzle-zod was just integrated into Drizzle 3 weeks ago
  - This also works with TanStack Start
  - tRPC routes can also be called on the server
  - TanStack Query can easily handle optimistic updates and for simple apps 
    even eliminate the need for state management
-->

---
layout: center
class: text-center
---

# How It Works
## Small example based on a guestbook

---
layout: center
class: text-center
---

# The Flow

<div class="text-2xl font-mono text-center space-y-6 mt-12">
  <div>🗄️ <span class="text-blue-400">Drizzle Schema</span></div>
  <div>⬇️</div>
  <div>🔧 <span class="text-green-400">drizzle-zod</span> <span class="text-gray-400 text-lg">(infer Zod schemas)</span></div>
  <div>⬇️</div>
  <div>⚡ <span class="text-purple-400">tRPC with TanStack Query</span> <span class="text-gray-400 text-lg">(type-safe API)</span></div>
  <div>⬇️</div>
  <div>📝 <span class="text-orange-400">React Hook Form</span> <span class="text-gray-400 text-lg">(validated forms)</span></div>
</div>

---

# Drizzle Database Schema

```ts {all|3,4|5}
const guestbookEntries = sqliteTable("guestbook_entries", {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text({ length: 50 }).notNull(),
  message: text({ length: 500 }).notNull(),
  createdAt: text().notNull().default(sql`CURRENT_TIMESTAMP`),
});
```

<div class="mt-4 text-xl">
Note the length constraints and default values.
</div>

---

# Infer Zod Schemas with drizzle-zod

```ts {all|3}
const insertGuestbookEntrySchema = createInsertSchema(
  guestbookEntries,
  { message: (schema) => schema.min(50) }
);
```

<div class="mt-4 text-xl">
<code>createInsertSchema</code> picks up constraints from Drizzle automatically (length, optional fields).<br />
You can extend or replace constraints if needed.
</div>
---

# Define tRPC Routes

```ts {all|2-5|3}
const guestbookRouter = router({
  createEntry: publicProcedure
    .input(insertGuestbookEntrySchema)
    .mutation(async ({ ctx, input }) =>
      ctx.db.insert(guestbookEntries).values(input).returning()),

  getAllEntries: publicProcedure
    .query(async ({ ctx }) => 
      ctx.db.select().from(guestbookEntries))
});
```

<div class="mt-4 text-xl">
Inputs are validated against the Zod schemas before the mutation runs. <br />
</div>

---

# Use tRPC queries with TanStack Query

```ts {1-2|4-5}
const { data } = trpc.guestbook.getAll.useQuery();
//      ^? { id: number; name: string; message: string; ... }[]

const create = trpc.guestbook.createEntry.useMutation();
create.mutate({ name: "Alice", message: "Hello!" });
```

<div class="mt-4 text-xl">
Return and input types are inferred from tRPC routes.
</div>

---

# Use Zod Schemas in React Hook Form

```ts {1-4|6-8}
const formSchema = insertGuestbookEntrySchema.omit({
  id: true, 
  createdAt: true
});

const form = useForm({
  resolver: zodResolver(formSchema),
});
```

<div class="mt-8 text-xl">
Reuse the same schema for server-side and client-side validation.
</div>

---
layout: center
class: text-center
---

# Let me show it to you in action...

---
layout: center
---

# What You Get

<div class="text-2xl mt-12 space-y-6">
  <div v-click="1" :class="$clicks > 1 ? 'opacity-30' : ''">
    ✅ <strong>Properly inferred TypeScript types</strong>
    <div class="text-lg text-gray-400 ml-8">From database to frontend without code generation</div>
  </div>

  <div v-click="2" :class="$clicks > 2 ? 'opacity-30' : ''">
    ✅ <strong>Runtime validation</strong>
    <div class="text-lg text-gray-400 ml-8">On both client and server</div>
  </div>

  <div v-click="3" :class="$clicks > 3 ? 'opacity-30' : ''">
    ✅ <strong>Great DX</strong>
    <div class="text-lg text-gray-400 ml-8">Autocomplete, type errors, find all references</div></div>

  <div v-click="4" :class="$clicks > 4 ? 'opacity-30' : ''">
    ✅ <strong>Single source of truth for types</strong>
    <div class="text-lg text-gray-400 ml-8">One schema to rule them all</div></div>
</div>



---
layout: cover
class: text-center
---

# Thank You!
## Questions?

Repository and slides can be found here
<div class="flex flex-col items-center justify-center h-full">
  <img src="/github-qr.png" alt="GitHub QR Code" class="w-64 h-64 mb-4" />
</div>
