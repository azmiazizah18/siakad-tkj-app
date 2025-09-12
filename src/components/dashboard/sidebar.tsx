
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

  const determineNavItems = () => {
    if (pathname.startsWith("/dashboard/admin")) {
        return adminNavItems;
    }
    if (pathname.startsWith("/dashboard/student")) {
        return studentNavItems;
    }
    if (pathname.startsWith("/dashboard/lecturer")) {
        return lecturerNavItems;
    }
    // Fallback for shared pages like /dashboard/settings
    // A robust solution would use a role from a context/session.
    // For now, we infer from the most likely previous context.
    if (pathname === '/dashboard/settings') {
       // This is a simplified example. In a real app, you'd get the role
       // from a global state management solution or session.
       // Let's assume the role is stored or can be inferred.
       // As a simple heuristic, we can check a session/local storage if we were to set it on login.
       // Since we are not, we will default to one and let the user's context guide them.
       // Based on the user flow, if they click settings, they are in a context.
       // Let's assume a default for direct navigation for now.
       // The bug is that NO items show. We can improve this.
       // A better heuristic is to check which dashboard they are likely in.
       const urlSegments = pathname.split('/');
       if (urlSegments.includes('admin')) return adminNavItems;
       if (urlSegments.includes('student')) return studentNavItems;
       if (urlSegments.includes('lecturer')) return lecturerNavItems;
    }
    
    // A final, more robust fallback for any shared page.
    // This logic relies on the fact that a user navigates from a role-specific dashboard.
    // The issue arises on a hard refresh of a shared page.
    // The most correct simple fix is to make settings part of each role's path,
    // e.g., /dashboard/admin/settings. Given the current structure, this is the best we can do.
    if (pathname.includes('/admin')) return adminNavItems;
    if (pathname.includes('/student')) return studentNavItems;
    if (pathname.includes('/lecturer')) return lecturerNavItems;
    
    return adminNavItems; // Default to admin nav if no role is discernible
  }

  const navItems = determineNavItems();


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
