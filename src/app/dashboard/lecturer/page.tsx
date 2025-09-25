
"use client";

import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockClassrooms, mockStudents, mockLecturers } from "@/lib/mock-data";
import { Activity, PlusCircle, MoreVertical, TrendingUp, Folder } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import type { User, Classroom } from "@/lib/types";
import { users } from "@/lib/users";
import { Skeleton } from "@/components/ui/skeleton";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { CreateClassDialog } from "@/components/dashboard/create-class-dialog";

function getCurrentUser(): User | null {
  // In a real app, this would come from a session/auth context.
  // For this prototype, we'll try to find a logged-in lecturer from the available users.
  // This is a simplified simulation. We'll check local storage or a similar mock mechanism if available,
  // otherwise, we guess based on what's available. For now, let's just pick one for display.
  // A better simulation would be to 'log in' a user and store their email.
  
  // Let's assume the first lecturer is logged in for demonstration if no other info is available.
  const loggedInUserEmail = typeof window !== 'undefined' ? localStorage.getItem('loggedInUser') : null;
  const lecturer = users.find(u => u.role === 'lecturer' && u.email === loggedInUserEmail);
  return lecturer || users.find(u => u.role === 'lecturer') || null;
}

export default function LecturerDashboardPage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [lecturerClasses, setLecturerClasses] = useState<Classroom[]>([]);
  const [isCreateClassOpen, setCreateClassOpen] = useState(false);

  useEffect(() => {
    // This is a client-side effect to simulate getting the current user
    // A real app would use a proper auth provider
    const user = getCurrentUser();
    setCurrentUser(user);
    if (user) {
        setLecturerClasses(mockClassrooms.filter(
            (classroom) => classroom.lecturerName === user.name
        ));
    }
    setIsMounted(true);
  }, []);

  const lecturerName = currentUser?.name?.split(',')[0] || "Guru";
  
  const handleCreateClass = (newClassData: { className: string; section: string; subject: string; room: string }) => {
    if (!currentUser) return;

    const newClass: Classroom = {
        id: `CLASS-${Date.now()}`,
        className: newClassData.className,
        courseName: newClassData.subject || 'Mata Pelajaran Baru',
        lecturerName: currentUser.name,
        studentCount: 0,
        imageUrl: `https://picsum.photos/seed/class-${Date.now()}/600/400`,
        imageHint: "classroom study",
    };
    
    // In a real app, you'd also update this on the server.
    // For now, we just update the local state.
    setLecturerClasses(prevClasses => [newClass, ...prevClasses]);
  };


  if (!isMounted || !currentUser) {
    return (
      <div className="container mx-auto py-4">
        <PageHeader title="Dashboard Guru" description="Memuat data..." />
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <Skeleton className="h-7 w-48 mb-2" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Skeleton className="h-7 w-40 mb-2" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <>
      <CreateClassDialog 
        isOpen={isCreateClassOpen} 
        onClose={() => setCreateClassOpen(false)}
        onCreate={handleCreateClass}
      />
      <div className="container mx-auto py-4">
        <PageHeader title={`Dashboard ${lecturerName}`} description={`Selamat Datang! Kelola mata pelajaran dan siswa Anda.`} />
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Mata Pelajaran (Kelas)</CardTitle>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <PlusCircle className="h-5 w-5 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Gabung Kelas</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setCreateClassOpen(true)}>Buat Kelas</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {lecturerClasses.length > 0 ? (
                  lecturerClasses.map((course) => (
                    <div key={course.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <h3 className="font-semibold">{course.courseName} <span className="text-sm text-muted-foreground font-normal">({course.className})</span></h3>
                        <p className="text-sm text-muted-foreground">{course.studentCount} Siswa</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                          <Link href="/dashboard/lecturer/grading">
                            <TrendingUp className="h-5 w-5" />
                            <span className="sr-only">Buka Penilaian</span>
                          </Link>
                        </Button>
                        <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                          <Link href="#" target="_blank">
                            <Folder className="h-5 w-5" />
                            <span className="sr-only">Buka Folder Kelas</span>
                          </Link>
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-5 w-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Move</DropdownMenuItem>
                            <DropdownMenuItem>Copy invite link</DropdownMenuItem>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuItem>Copy</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">Archive</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-sm">Tidak ada kelas yang ditugaskan untuk Anda saat ini.</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Aktivitas Terkini</CardTitle>
              <Activity className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                  <div>
                    <p className="text-sm font-medium">Tugas baru dikumpulkan untuk INF101.</p>
                    <p className="text-xs text-muted-foreground">oleh {mockStudents[0].name} - 1 jam lalu</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2" />
                  <div>
                    <p className="text-sm font-medium">Pertanyaan di forum INF102.</p>
                    <p className="text-xs text-muted-foreground">oleh {mockStudents[1].name} - 3 jam lalu</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                  <div>
                    <p className="text-sm font-medium">Nilai untuk UTS INF201 harus diisi.</p>
                    <p className="text-xs text-muted-foreground">Pengingat Sistem - 2 hari lalu</p>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
