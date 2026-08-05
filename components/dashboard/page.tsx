<UserProfile />
import UserProfile from "@/components/dashboard/user-profile";
import Header from "@/components/dashboard/header";
import Analytics from "@/components/dashboard/analytics";
import QuickActions from "@/components/dashboard/quick-actions";
import Notifications from "@/components/dashboard/notifications";
import RecentProjects from "@/components/dashboard/recent-activity";

export default function DashboardPage() {
  return (
    <div className="p-10">

      <Header />
      <UserProfile />

      <section className="mt-10 rounded-3xl bg-gradient-to-r from-[#00B5C8] to-cyan-500 p-10 text-white shadow-2xl">

        <h1 className="text-5xl font-bold">
          👋 Welcome Back
        </h1>

        <p className="mt-3 text-xl text-white/90">
          Turn today's ideas into tomorrow's digital products.
        </p>

      </section>

      <div className="mt-10">
        <Analytics />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">

        <QuickActions />

        <Notifications />

      </div>

      <div className="mt-10">

        <RecentProjects />

      </div>

    </div>
  );
}