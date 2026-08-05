import { supabase } from "@/lib/supabase";

export default async function TestPage() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold text-green-600">
        ✅ Supabase Connected
      </h1>

      <p className="mt-4">
        Your Afrishore Digital Solutions Lab is now connected to Supabase.
      </p>
    </main>
  );
}