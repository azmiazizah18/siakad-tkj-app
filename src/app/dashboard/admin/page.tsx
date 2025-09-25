
"use client";

import { PageHeader } from "@/components/page-header";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Users, GraduationCap, BookOpen, Wallet, School, Calendar } from "lucide-react";
import { ClassroomCard } from "@/components/dashboard/classroom-card";
import { mockClassrooms, mockLecturers, mockStudents } from "@/lib/mock-data";


export default function AdminDashboardPage() {
  return (
    <div className="container mx-auto py-4">
      <PageHeader title="Dashboard Admin" description="Ringkasan statistik dan aktivitas sekolah." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <StatsCard title="Total Siswa" value={mockStudents.length.toString()} icon={Users} description="+5% dari bulan lalu" />
        <StatsCard title="Total Guru" value={mockLecturers.length.toString()} icon={GraduationCap} description="+2 dari tahun lalu" />
        <StatsCard title="Mata Pelajaran" value="7" icon={BookOpen} description="Informatika & lainnya" />
        <StatsCard title="Kelas" value={mockClassrooms.length.toString()} icon={School} description="X, XI, XII TKJ" />
        <StatsCard title="Jadwal & Kalender" value="Terpusat" icon={Calendar} description="Lihat jadwal" />
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-bold tracking-tight text-foreground mb-4">
          Daftar Kelas
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {mockClassrooms.map((classroom) => (
            <ClassroomCard key={classroom.id} classroom={classroom} />
          ))}
        </div>
      </div>
    </div>
  );
}
