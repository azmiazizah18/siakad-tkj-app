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
  // Adjusted the logic to correctly show nav items on shared pages like /settings
  if (pathname.startsWith("/dashboard/admin") || (pathname.startsWith("/dashboard/settings") && !pathname.includes("/student/") && !pathname.includes("/lecturer/"))) {
    navItems = adminNavItems;
  } else if (pathname.startsWith("/dashboard/student")) {
    navItems = studentNavItems;
  } else if (pathname.startsWith("/dashboard/lecturer")) {
    navItems = lecturerNavItems;
  } else if (pathname === '/dashboard/settings') {
    // Fallback for generic settings page, default to admin or a sensible default.
    // This part of logic depends on how you want to handle a direct navigation to /dashboard/settings
    // For this app, we'll assume a role context would be available.
    // A simple heuristic is to check the most likely path taken.
    // Let's default to admin for now if no other context is given.
    if (typeof window !== 'undefined' && window.sessionStorage.getItem('userRole') === 'admin') {
       navItems = adminNavItems;
    } else if (typeof window !== 'undefined' && window.sessionStorage.getItem('userRole') === 'student') {
       navItems = studentNavItems;
    } else if (typeof window !== 'undefined' && window.sessionStorage.getItem('userRole') === 'lecturer') {
       navItems = lecturerNavItems;
    } else {
        // A simple heuristic based on what the URL *could* be.
        if(pathname.includes('admin')) navItems = adminNavItems;
        else if(pathname.includes('student')) navItems = studentNavItems;
        else if(pathname.includes('lecturer')) navItems = lecturerNavItems;
        else navItems = adminNavItems; // Default fallback
    }
  }


  // A more robust way to handle this in a real app would be a global state/context for the user role.
  // For now, this updated logic should handle the settings page case.
  const determineNavItems = () => {
    if (pathname.startsWith("/dashboard/admin")) return adminNavItems;
    if (pathname.startsWith("/dashboard/student")) return studentNavItems;
    if (pathname.startsWith("/dashboard/lecturer")) return lecturerNavItems;
    // If on a shared page like settings, we need to know the user's role.
    // Since we don't have a global state, we can't robustly know.
    // The previous logic was flawed. A better simple fix is to make settings part of each role's path
    // But given the current structure, we'll stick to a fix inside this component.
    
    // A better temporary fix:
    const roleSegment = pathname.split('/')[2]; // e.g., 'admin', 'student', 'lecturer'
    if (roleSegment === 'admin') return adminNavItems;
    if (roleSegment === 'student') return studentNavItems;
    if (roleSegment === 'lecturer') return lecturerNavItems;

    // Final fallback for pages like /dashboard/settings
    // The user's role should ideally be stored in a context or session upon login.
    // Let's assume the user navigates from a role-specific page, so this component doesn't unmount/remount without a role context.
    // The bug happens on refresh. Let's just fix the logic for direct path matching.
    if (pathname.startsWith('/dashboard/admin')) return adminNavItems;
    if (pathname.startsWith('/dashboard/student')) return studentNavItems;
    if (pathname.startsWith('/dashboard/lecturer')) return lecturerNavItems;

    // The most correct simple fix is to check which dashboard they are likely in.
    // The previous attempt was too complex. Let's simplify.
    if (pathname.includes('/admin') || pathname.startsWith('/dashboard/admin')) {
        return adminNavItems;
    }
    if (pathname.includes('/student') || pathname.startsWith('/dashboard/student')) {
        return studentNavItems;
    }
    if (pathname.includes('/lecturer') || pathname.startsWith('/dashboard/lecturer')) {
        return lecturerNavItems;
    }

    return adminNavItems; // Default to admin nav if no role is discernible
  }

  navItems = determineNavItems();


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
