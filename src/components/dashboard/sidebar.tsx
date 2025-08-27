"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminNavItems, studentNavItems, lecturerNavItems } from "@/lib/mock-data";
import type { NavItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";

export function DashboardSidebar() {
  return (
    <aside className="hidden lg:block w-64 flex-shrink-0 border-r bg-card">
      <div className="flex h-full flex-col">
        <div className="h-16 flex items-center px-6 border-b">
          <Logo />
        </div>
        <nav className="flex-1 px-4 py-6">
          <SidebarNav />
        </nav>
      </div>
    </aside>
  );
}

export function SidebarNav() {
  const pathname = usePathname();

  let navItems: NavItem[] = [];
  if (pathname.startsWith("/dashboard/admin")) {
    navItems = adminNavItems;
  } else if (pathname.startsWith("/dashboard/student")) {
    navItems = studentNavItems;
  } else if (pathname.startsWith("/dashboard/lecturer")) {
    navItems = lecturerNavItems;
  }

  return (
    <ul className="space-y-1">
      {navItems.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              pathname === item.href
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
            )}
          >
            <item.icon className="h-4 w-4" />
            <span>{item.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
