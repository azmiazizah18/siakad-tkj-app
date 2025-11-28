
"use client";

import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockClassrooms } from "@/lib/mock-data";
import { Activity, PlusCircle, MoreVertical, Folder, Edit, Copy, Move, Link2, Archive as ArchiveIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import type { User, Classroom, Student } from "@/lib/types";
import { users } from "@/lib/users";
import { Skeleton } from "@/components/ui/skeleton";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { CreateClassDialog } from "@/components/dashboard/create-class-dialog";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getStudents } from "@/lib/firebase/firestore";

function getCurrentUser(): User | null {
  const loggedInUserEmail = typeof window !== 'undefined' ? localStorage.getItem('loggedInUser') : null;
  const lecturer = users.find(u => u.role === 'lecturer' && u.email === loggedInUserEmail);
  return lecturer || users.find(u => u.role === 'lecturer') || null;
}

export default function LecturerDashboardPage() {
  const { toast } = useToast();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const [allStudents, setAllStudents] = useState<Student[]>([]);
  const [activeClasses, setActiveClasses] = useState<Classroom[]>([]);
  const [archivedClasses, setArchivedClasses] = useState<Classroom[]>([]);
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [selectedClass, setSelectedClass] = useState<Classroom | null>(null);

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);
    if (user) {
      setTimeout(() => {
        const lecturerClasses = mockClassrooms.filter(c => c.lecturerName === user.name);
        setActiveClasses(lecturerClasses);
        getStudents().then(students => {
            setAllStudents(students);
            setIsLoading(false);
        });
      }, 500);
    }
  }, []);

  const lecturerName = currentUser?.name?.split(',')[0] || "Guru";

  const handleOpenDialog = (mode: "create" | "edit", classroom?: Classroom) => {
    setDialogMode(mode);
    setSelectedClass(classroom || null);
    setIsDialogOpen(true);
  };
  
  const handleDialogSubmit = (data: { className: string; subject: string; }) => {
    if (dialogMode === "create" && currentUser) {
      const newClass: Classroom = {
          id: `CLASS-${Date.now()}`,
          className: data.className,
          courseName: data.subject || 'Mata Pelajaran Baru',
          lecturerName: currentUser.name,
          studentCount: 0,
          imageUrl: `https://picsum.photos/seed/class-${Date.now()}/600/400`,
          imageHint: "classroom study",
      };
      setActiveClasses(prev => [newClass, ...prev]);
      toast({ title: "Kelas Dibuat", description: `Kelas "${data.className}" telah berhasil dibuat.` });
    } else if (dialogMode === "edit" && selectedClass) {
      const updatedData = { ...selectedClass, className: data.className, courseName: data.subject };
      setActiveClasses(prev => prev.map(c => 
        c.id === selectedClass.id ? updatedData : c
      ));
      toast({ title: "Kelas Diperbarui", description: `Kelas "${data.className}" telah diperbarui.` });
    }
  };

  const handleArchiveAction = (classId: string) => {
    const classToArchive = activeClasses.find(c => c.id === classId);
    if (classToArchive) {
      setActiveClasses(prev => prev.filter(c => c.id !== classId));
      setArchivedClasses(prev => [classToArchive, ...prev]);
      toast({ title: "Kelas Diarsipkan", description: `Kelas "${classToArchive.className}" telah diarsipkan.` });
    }
  };
  
  const showNotImplementedToast = (feature: string) => {
    toast({ title: "Fitur Dalam Pengembangan", description: `Fungsionalitas "${feature}" akan segera hadir.` });
  };

  const recentStudents = allStudents.slice(0, 2);

  if (isLoading || !currentUser) {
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
        isOpen={isDialogOpen} 
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleDialogSubmit}
        mode={dialogMode}
        initialData={selectedClass}
      />
      <div className="container mx-auto py-4">
        <PageHeader title={`Dashboard ${lecturerName}`} description={`Selamat Datang! Kelola mata pelajaran dan siswa Anda.`} />
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Mata Pelajaran (Kelas)</CardTitle>
               <Button variant="outline" size="sm" onClick={() => handleOpenDialog('create')}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Buat Kelas
                </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeClasses.length > 0 ? (
                  activeClasses.map((course) => (
                    <div key={course.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                       <div className="flex items-center gap-3">
                        <Image src={course.imageUrl} alt={course.courseName} width={48} height={48} className="rounded-md object-cover h-12 w-12" data-ai-hint={course.imageHint} />
                        <div>
                            <h3 className="font-semibold">{course.courseName} <span className="text-sm text-muted-foreground font-normal">({course.className})</span></h3>
                            <p className="text-sm text-muted-foreground">{allStudents.filter(s => s.class === course.className).length} Siswa</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-5 w-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onSelect={() => showNotImplementedToast('Move')}>
                              <Move className="mr-2 h-4 w-4"/> Move
                            </DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => showNotImplementedToast('Copy invite link')}>
                              <Link2 className="mr-2 h-4 w-4"/> Copy invite link
                            </DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => handleOpenDialog('edit', course)}>
                              <Edit className="mr-2 h-4 w-4"/> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => showNotImplementedToast('Copy')}>
                              <Copy className="mr-2 h-4 w-4"/> Copy
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive" onSelect={() => handleArchiveAction(course.id)}>
                              <ArchiveIcon className="mr-2 h-4 w-4"/> Archive
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-sm text-center py-8">Tidak ada kelas aktif. Coba buat kelas baru.</p>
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
                   <Avatar className="h-8 w-8 border">
                      <AvatarImage src={`https://i.pravatar.cc/40?u=${recentStudents[0]?.email}`} />
                      <AvatarFallback>{recentStudents[0]?.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">Tugas baru dikumpulkan untuk INF101.</p>
                    <p className="text-xs text-muted-foreground">oleh {recentStudents[0]?.name} - 1 jam lalu</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                   <Avatar className="h-8 w-8 border">
                      <AvatarImage src={`https://i.pravatar.cc/40?u=${recentStudents[1]?.email}`} />
                      <AvatarFallback>{recentStudents[1]?.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">Pertanyaan di forum INF102.</p>
                    <p className="text-xs text-muted-foreground">oleh {recentStudents[1]?.name} - 3 jam lalu</p>
                  </div>
                </li>
                 <li className="flex items-start gap-3">
                   <div className="h-8 w-8 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                   </div>
                  <div>
                    <p className="text-sm font-medium">Nilai untuk UTS INF201 harus diisi.</p>
                    <p className="text-xs text-muted-foreground">Pengingat Sistem - 2 hari lalu</p>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
        
        {archivedClasses.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold tracking-tight text-foreground mb-4">
              Kelas yang Diarsipkan
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {archivedClasses.map((course) => (
                <Card key={course.id} className="opacity-60">
                   <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle className="text-base">{course.courseName}</CardTitle>
                        <CardDescription>{course.className}</CardDescription>
                      </div>
                      <Badge variant="secondary">Diarsipkan</Badge>
                   </CardHeader>
                   <CardContent>
                      <p className="text-sm text-muted-foreground">{allStudents.filter(s => s.class === course.className).length} Siswa</p>
                   </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
