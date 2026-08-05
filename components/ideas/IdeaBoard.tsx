"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import IdeaCard from "./IdeaCard";

type Idea = {
  id: number;
  title: string;
  category: string;
  department: string | null;
  status: string;
  created_at: string | null;
};

const columns = [
  {
    title: "Submitted",
    color: "bg-blue-500",
  },
  {
    title: "Under Review",
    color: "bg-yellow-500",
  },
  {
    title: "Approved",
    color: "bg-green-500",
  },
  {
    title: "In Development",
    color: "bg-purple-500",
  },
  {
    title: "Implemented",
    color: "bg-emerald-600",
  },
];

export default function IdeaBoard() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadIdeas() {
    const { data, error } = await supabase
      .from("ideas")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setIdeas(data);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadIdeas();

    const channel = supabase
      .channel("ideas-board")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "ideas",
        },
        () => {
          loadIdeas();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (loading) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center shadow">
        <h2 className="text-xl font-semibold text-gray-600">
          Loading Ideas...
        </h2>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto pb-4">
      <div className="grid min-w-[1700px] grid-cols-5 gap-6">
        {columns.map((column) => {
          const columnIdeas = ideas.filter(
            (idea) => idea.status === column.title
          );

          return (
            <div
              key={column.title}
              className="rounded-3xl bg-gray-100 p-5"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`h-4 w-4 rounded-full ${column.color}`}
                  />

                  <h2 className="text-xl font-bold">
                    {column.title}
                  </h2>
                </div>

                <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold shadow">
                  {columnIdeas.length}
                </span>
              </div>

              <div className="space-y-5">
                {columnIdeas.length === 0 ? (
                  <div className="rounded-3xl border-2 border-dashed border-gray-300 bg-white p-8 text-center">
                    <p className="text-gray-400">
                      No ideas yet
                    </p>
                  </div>
                ) : (
                  columnIdeas.map((idea) => (
                    <IdeaCard
                      key={idea.id}
                      id={idea.id}
                      title={idea.title}
                      category={idea.category}
                      department={idea.department}
                      status={idea.status}
                      created_at={idea.created_at}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}