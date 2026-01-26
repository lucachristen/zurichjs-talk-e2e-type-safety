"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertGuestbookEntrySchema } from "@/db/validation";
import { trpc } from "@/lib/trpc";

const formSchema = insertGuestbookEntrySchema.omit({ id: true, createdAt: true });

export function GuestbookForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(formSchema),
  });

  const utils = trpc.useUtils();
  const create = trpc.guestbook.createEntry.useMutation({
    onSuccess: () => {
       utils.guestbook.getAllEntries.invalidate();
       reset();
    },
  });

  return (
    <form onSubmit={handleSubmit((data) => create.mutate(data))} className="space-y-3">
      <input
        {...register("name")}
        placeholder="Your name"
        className="w-full p-3 border rounded-lg"
      />
      {errors.name && <p className="text-red-600 text-sm">{errors.name.message}</p>}

      <textarea
        {...register("message")}
        placeholder="Leave a message..."
        rows={3}
        className="w-full p-3 border rounded-lg"
      />
      {errors.message && <p className="text-red-600 text-sm">{errors.message.message}</p>}

      <button
        type="submit"
        disabled={create.isPending}
        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium"
      >
        {create.isPending ? "Signing..." : "Sign Guestbook"}
      </button>
    </form>
  );
}
