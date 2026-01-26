"use client";

import { trpc } from "@/lib/trpc";

export function GuestbookEntries() {
  const { data: entries } = trpc.guestbook.getAllEntries.useQuery();

  return (
    <div className="space-y-4">
      {entries?.map((entry) => (
        <div key={entry.id} className="border-b pb-4">
          <div className="flex justify-between items-start mb-2">
            <span className="font-semibold text-gray-900">{entry.name}</span>
            <span className="text-xs text-gray-500">
              {new Date(entry.createdAt).toISOString().split('T')[0]}
            </span>
          </div>
          <p className="text-gray-700">{entry.message}</p>
        </div>
      ))}
      {!entries?.length && (
        <p className="text-gray-500 text-center py-8">No entries yet. Be the first!</p>
      )}
    </div>
  );
}
