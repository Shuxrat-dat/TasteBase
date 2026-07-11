import type { ReactNode } from "react";

import { SidebarNav } from "@/features/dashboard/components/sidebar-nav";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="container py-8">
      <div className="grid gap-8 md:grid-cols-[210px_1fr]">
        <aside className="md:sticky md:top-24 md:self-start">
          <SidebarNav />
        </aside>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
