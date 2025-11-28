
"use client";

import { DashboardHeader } from "@/components/dashboard/header";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isSubjectDetailPage = pathname.includes('/dashboard/student/subjects/');

  return (
    <div className="flex h-screen w-full font-body overflow-hidden">
      {!isSubjectDetailPage && <DashboardSidebar />}
      <div className="flex flex-1 flex-col">
        {!isSubjectDetailPage && <DashboardHeader />}
        <main className={cn("flex-1 overflow-y-auto bg-background", isSubjectDetailPage && "h-full")}>
          <div className={cn(!isSubjectDetailPage && "h-full")}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
