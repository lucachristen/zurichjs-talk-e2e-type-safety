import { GuestbookForm } from "@/components/GuestbookForm";
import { GuestbookEntries } from "@/components/GuestbookEntries";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Guestbook</h1>
        </header>

        <div className="space-y-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Sign the Guestbook</h2>
            <GuestbookForm />
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Entries</h2>
            <GuestbookEntries />
          </div>
        </div>
      </div>
    </div>
  );
}
