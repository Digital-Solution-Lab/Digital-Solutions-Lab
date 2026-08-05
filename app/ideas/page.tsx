import IdeaStats from "@/components/ideas/IdeaStats";
import IdeaBoard from "@/components/ideas/IdeaBoard";
import IdeaForm from "@/components/ideas/IdeaForm";

export default function IdeasPage() {
  return (
    <main className="space-y-10 p-10">
      <IdeaStats />

      <IdeaBoard />

      <IdeaForm />
    </main>
  );
}