
"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import { ClassroomCard } from "@/components/dashboard/classroom-card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { Classroom } from "@/lib/types";
import { CreateClassDialog } from "@/components/dashboard/create-class-dialog";
import { useToast } from "@/hooks/use-toast";
import { getClassrooms, addClassroom, updateClassroom, deleteClassroom } from "@/lib/firebase/firestore";
import { users } from "@/lib/users";


function PageSkeleton() {
  return (
    <div className="container mx-auto py-4">
      <PageHeader title="Kelola Kelas" description="Memuat data kelas...">
        <Button disabled>
          <PlusCircle className="mr-2 h-4 w-4" />
          Tambah Kelas
        </Button>
      </PageHeader>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-64 w-full" />
        ))}
      </div>
    </div>
  );
}


export default function ClassesPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [selectedClass, setSelectedClass] = useState<Classroom | null>(null);
  
  useEffect(() => {
    const fetchClassrooms = async () => {
      setIsLoading(true);
      const data = await getClassrooms();
      setClassrooms(data);
      setIsLoading(false);
    };
    fetchClassrooms();
  }, []);

  const handleOpenDialog = (mode: "create" | "edit", classroom?: Classroom) => {
    setDialogMode(mode);
    setSelectedClass(classroom || null);
    setIsDialogOpen(true);
  };
  
  const handleDialogSubmit = async (data: { className: string; subject: string; }) => {
    if (dialogMode === "create") {
      const newClass: Omit<Classroom, 'id'> = {
          className: data.className,
          courseName: data.subject,
          lecturerName: users.find(u => u.role === 'admin')?.name || "Admin",
          studentCount: 0,
          imageUrl: `https://picsum.photos/seed/class-${Date.now()}/600/400`,
          imageHint: "classroom study",
      };
      try {
        const createdClass = await addClassroom(newClass);
        setClassrooms(prev => [createdClass, ...prev]);
        toast({ title: "Kelas Dibuat", description: `Kelas "${data.className}" telah berhasil dibuat.` });
      } catch (error) {
        toast({ variant: "destructive", title: "Gagal Membuat Kelas", description: "Terjadi kesalahan saat menyimpan data." });
      }
    } else if (dialogMode === "edit" && selectedClass) {
      const updatedData = { className: data.className, courseName: data.subject };
       try {
        await updateClassroom(selectedClass.id, updatedData);
        setClassrooms(prev => prev.map(c => 
          c.id === selectedClass.id ? { ...c, ...updatedData } : c
        ));
        toast({ title: "Kelas Diperbarui", description: `Kelas "${data.className}" telah diperbarui.` });
      } catch (error) {
        toast({ variant: "destructive", title: "Gagal Memperbarui Kelas", description: "Terjadi kesalahan saat menyimpan data." });
      }
    }
  };

  const handleDelete = async (classId: string) => {
    const classToDelete = classrooms.find(c => c.id === classId);
     try {
      await deleteClassroom(classId);
      setClassrooms(prev => prev.filter(c => c.id !== classId));
      toast({ title: "Kelas Dihapus", description: `Kelas "${classToDelete?.className}" telah dihapus.` });
    } catch (error) {
      toast({ variant: "destructive", title: "Gagal Menghapus Kelas", description: "Terjadi kesalahan saat menghapus data." });
    }
  };

  if (isLoading) {
    return <PageSkeleton />;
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
        <PageHeader title="Kelola Kelas" description="Kelola semua kelas dan mata pelajaran yang diajarkan.">
          <Button onClick={() => handleOpenDialog('create')}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Tambah Kelas
          </Button>
        </PageHeader>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {classrooms.map((classroom) => (
            <ClassroomCard 
              key={classroom.id} 
              classroom={classroom}
              onEdit={() => handleOpenDialog('edit', classroom)}
              onArchive={() => handleDelete(classroom.id)}
             />
          ))}
        </div>
      </div>
    </>
  );
}
