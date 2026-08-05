"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type UserProfile = {
  email: string;
};

export default function UserProfile() {
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    async function loadUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        setUser({
          email: user.email ?? "",
        });
      }
    }

    loadUser();
  }, []);

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 18
      ? "Good Afternoon"
      : "Good Evening";

  const today = new Date().toLocaleDateString("en-ZA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="rounded-3xl bg-gradient-to-r from-[#00B5C8] to-[#0099AA] p-8 text-white shadow-xl">

      <h1 className="text-4xl font-bold">
        {greeting}
        {user ? `, ${user.email.split("@")[0]}` : ""} 👋
      </h1>

      <p className="mt-2 text-lg text-cyan-100">
        Welcome to the Afrishore Digital Solutions Lab
      </p>

      <div className="mt-6 flex flex-wrap gap-8">

        <div>
          <p className="text-sm uppercase tracking-widest text-cyan-200">
            Today
          </p>

          <h2 className="text-xl font-semibold">
            {today}
          </h2>
        </div>

        <div>
          <p className="text-sm uppercase tracking-widest text-cyan-200">
            Logged In As
          </p>

          <h2 className="text-xl font-semibold">
            {user?.email ?? "Loading..."}
          </h2>
        </div>

      </div>

    </div>
  );
}