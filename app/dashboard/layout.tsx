import Sidebar from "@/components/dashboard/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F4F6F8]">

      <Sidebar />

      <main className="ml-80 min-h-screen p-8">
        {children}
      </main>

    </div>
  );
}