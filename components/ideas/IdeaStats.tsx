"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  Lightbulb,
  Clock3,
  CheckCircle,
  Users,
} from "lucide-react";

type Stats = {
  totalIdeas: number;
  pendingReview: number;
  approved: number;
  contributors: number;
};

export default function IdeaStats() {
  const [stats, setStats] = useState<Stats>({
    totalIdeas: 0,
    pendingReview: 0,
    approved: 0,
    contributors: 0,
  });

  const [loading, setLoading] = useState(true);

  async function loadStats() {
    setLoading(true);

    const { data, error } = await supabase
      .from("ideas")
      .select("status, created_by");

    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }

    const totalIdeas = data.length;

    const pendingReview = data.filter(
      (idea) => idea.status === "Under Review"
    ).length;

    const approved = data.filter(
      (idea) => idea.status === "Approved"
    ).length;

    const contributors = new Set(
      data
        .map((idea) => idea.created_by)
        .filter(Boolean)
    ).size;

    setStats({
      totalIdeas,
      pendingReview,
      approved,
      contributors,
    });

    setLoading(false);
  }

  useEffect(() => {
    loadStats();

    const channel = supabase
      .channel("idea-stats")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "ideas",
        },
        () => {
          loadStats();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const cards = [
    {
      title: "Total Ideas",
      value: stats.totalIdeas,
      icon: Lightbulb,
      color: "bg-cyan-50",
      iconColor: "text-[#00B5C8]",
    },
    {
      title: "Pending Review",
      value: stats.pendingReview,
      icon: Clock3,
      color: "bg-yellow-50",
      iconColor: "text-yellow-600",
    },
    {
      title: "Approved",
      value: stats.approved,
      icon: CheckCircle,
      color: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      title: "Contributors",
      value: stats.contributors,
      icon: Users,
      color: "bg-purple-50",
      iconColor: "text-purple-600",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {card.title}
                </p>

                <h2 className="mt-3 text-4xl font-bold text-gray-900">
                  {loading ? "..." : card.value}
                </h2>
              </div>

              <div className={`rounded-2xl p-4 ${card.color}`}>
                <Icon
                  className={card.iconColor}
                  size={30}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}