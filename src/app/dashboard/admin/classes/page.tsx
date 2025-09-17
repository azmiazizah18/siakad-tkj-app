
"use client";

import { PageHeader } from "@/components/page-header";
import { ClassroomCard } from "@/components/dashboard/classroom-card";
import { mockClassrooms } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function ClassesPage() {
  return (
    <div className="container mx-auto py-4">
      <PageHeader title="Kelola Kelas" description="Kelola semua kelas dan mata pelajaran yang diajarkan.">
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Tambah Kelas
        </Button>
      </PageHeader>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {mockClassrooms.slice(0,4).map((classroom) => (
          <ClassroomCard key={classroom.id} classroom={classroom} />
        ))}
      </div>
    </div>
  );
}
