import Header from "@/components/dashboard/header";
import WelcomeBanner from "@/components/dashboard/welcome-banner";
import Analytics from "@/components/dashboard/analytics";
import ExecutiveKPIs from "@/components/dashboard/executive-kpis";
import InnovationChart from "@/components/dashboard/innovation-chart";
import RecentActivity from "@/components/dashboard/recent-activity";
import QuickActions from "@/components/dashboard/quick-actions";
import Notifications from "@/components/dashboard/notifications";
import RecentProjects from "@/components/dashboard/recent-activity";

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      <Header />

      <WelcomeBanner />

      <Analytics />

      <ExecutiveKPIs />

      <div className="grid gap-8 xl:grid-cols-2">
        <InnovationChart />
        <RecentActivity />
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <QuickActions />
        <Notifications />
      </div>

      <RecentProjects />

    </div>
  );
}