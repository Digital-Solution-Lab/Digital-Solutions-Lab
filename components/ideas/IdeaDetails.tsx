import StatusBadge from "./StatusBadge";
import IdeaMeta from "./IdeaMeta";
import Comments from "./Comments";

type Idea = {
  id: number;
  title: string;
  category: string;
  department: string | null;
  status: string;
  problem: string;
  solution: string;
  benefits: string;
  created_at: string | null;
  created_by: string | null;
};

type Props = {
  idea: Idea;
};

export default function IdeaDetails({
  idea,
}: Props) {
  return (
    <div className="space-y-8">

      <div className="rounded-3xl bg-white p-10 shadow-sm">

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

          <div>

            <h1 className="text-4xl font-bold text-gray-900">
              {idea.title}
            </h1>

            <p className="mt-2 text-lg text-gray-500">
              Innovation Details
            </p>

          </div>

          <StatusBadge status={idea.status} />

        </div>

      </div>

      <IdeaMeta
        department={idea.department}
        category={idea.category}
        created_at={idea.created_at}
        created_by={idea.created_by}
      />

      <div className="rounded-3xl bg-white p-8 shadow-sm">

        <h2 className="mb-4 text-2xl font-bold">
          Business Problem
        </h2>

        <p className="leading-8 whitespace-pre-wrap">
          {idea.problem}
        </p>

      </div>

      <div className="rounded-3xl bg-white p-8 shadow-sm">

        <h2 className="mb-4 text-2xl font-bold">
          Proposed Solution
        </h2>

        <p className="leading-8 whitespace-pre-wrap">
          {idea.solution}
        </p>

      </div>

      <div className="rounded-3xl bg-white p-8 shadow-sm">

        <h2 className="mb-4 text-2xl font-bold">
          Expected Benefits
        </h2>

        <p className="leading-8 whitespace-pre-wrap">
          {idea.benefits}
        </p>

      </div>

      <Comments />

    </div>
  );
}