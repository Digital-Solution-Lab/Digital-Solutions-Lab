import { notFound } from "next/navigation";
import Link from "next/link";

import { supabase } from "@/lib/supabase";
import IdeaDetails from "@/components/ideas/IdeaDetails";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function IdeaPage({
  params,
}: PageProps) {
  const { id } = await params;

  const { data: idea, error } = await supabase
    .from("ideas")
    .select("*")
    .eq("id", Number(id))
    .single();

  if (error || !idea) {
    notFound();
  }

  return (
    <main className="space-y-8">

      <Link
        href="/ideas"
        className="inline-flex items-center rounded-xl bg-white px-5 py-3 font-semibold text-[#00B5C8] shadow hover:bg-gray-100"
      >
        ← Back to Ideas
      </Link>

      <IdeaDetails idea={idea} />

    </main>
  );
}