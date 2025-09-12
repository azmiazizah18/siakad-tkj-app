
"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import type { User } from "@/lib/types";
import { users } from "@/lib/users";
import { Skeleton } from "@/components/ui/skeleton";

type UserRole = "admin" | "lecturer" | "student" | "unknown";

function getUserForRole(role: UserRole): User | null {
  // This logic now more robustly finds the user based on the role.
  // In a real app, this might be an API call `getUser(userId)`.
  const user = users.find(u => u.role === role);
  return user || null;
}

export default function SettingsPage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // A more robust way to get the role would be from a global context/session.
    // For this prototype, we will infer the role from the URL.
    let role: UserRole = "unknown";
    
    // On login, we should be setting this value.
    // For now, let's just make the settings page work based on URL.
    if (pathname.startsWith("/dashboard/admin")) {
      role = "admin";
    } else if (pathname.startsWith("/dashboard/lecturer")) {
      role = "lecturer";
    } else if (pathname.startsWith("/dashboard/student")) {
      role = "student";
    } else if (pathname === '/dashboard/settings') {
        // This is a tricky case. If navigated directly, we don't have role context.
        // A real app would get the role from a session. For this prototype,
        // we can try to guess from document.referrer or default to one.
        // Let's check referrer and then default to admin.
        const referrer = typeof window !== 'undefined' ? document.referrer : '';
        if (referrer.includes('/dashboard/admin')) {
            role = 'admin';
        } else if (referrer.includes('/dashboard/lecturer')) {
            role = 'lecturer';
        } else if (referrer.includes('/dashboard/student')) {
            role = 'student';
        } else {
            role = 'admin'; // Default fallback
        }
    }


    setCurrentUser(getUserForRole(role));
    setIsMounted(true);
  }, [pathname]);

  if (!isMounted || !currentUser) {
    return (
       <div className="container mx-auto py-4">
        <PageHeader
          title="Pengaturan"
          description="Kelola pengaturan akun dan preferensi aplikasi Anda."
        />
        <div className="max-w-3xl mx-auto space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Profil Pengguna</CardTitle>
                    <CardDescription>
                        Perbarui informasi pribadi Anda.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Nama Lengkap</Label>
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Alamat Email</Label>
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="current-password">Password Saat Ini</Label>
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="new-password">Password Baru</Label>
                        <Skeleton className="h-10 w-full" />
                    </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button disabled>Simpan Perubahan</Button>
                </CardFooter>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Preferensi Tampilan</CardTitle>
                    <CardDescription>
                    Sesuaikan tampilan dan nuansa aplikasi.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-10 w-[240px]" />
                </CardContent>
             </Card>
        </div>
      </div>
    )
  }


  return (
    <div className="container mx-auto py-4">
      <PageHeader
        title="Pengaturan"
        description="Kelola pengaturan akun dan preferensi aplikasi Anda."
      />
      <div className="max-w-3xl mx-auto space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Profil Pengguna</CardTitle>
            <CardDescription>
              Perbarui informasi pribadi Anda.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nama Lengkap</Label>
              <Input id="name" defaultValue={currentUser.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Alamat Email</Label>
              <Input id="email" type="email" defaultValue={currentUser.email} disabled />
              <p className="text-xs text-muted-foreground">
                Email tidak dapat diubah.
              </p>
            </div>
             <div className="space-y-2">
              <Label htmlFor="current-password">Password Saat Ini</Label>
              <Input id="current-password" type="password" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="new-password">Password Baru</Label>
              <Input id="new-password" type="password" />
            </div>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button>Simpan Perubahan</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Preferensi Tampilan</CardTitle>
            <CardDescription>
              Sesuaikan tampilan dan nuansa aplikasi.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="theme">Tema</Label>
              <Select defaultValue="system">
                <SelectTrigger id="theme" className="w-[240px]">
                  <SelectValue placeholder="Pilih tema" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Terang</SelectItem>
                  <SelectItem value="dark">Gelap</SelectItem>
                  <SelectItem value="system">Sistem</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
