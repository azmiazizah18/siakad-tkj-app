
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { User, BookOpen, FileText } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function LandingPage() {
  return (
    <>
      {/* Left Content */}
      <aside className="lg:col-span-3">
        <Card>
          <CardHeader>
            <CardTitle>Fitur Unggulan</CardTitle>
            <CardDescription>Jelajahi kemampuan inti platform kami.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FeatureItem icon={User} title="Manajemen Pengguna" description="Kelola profil siswa, guru, dan admin dengan mudah." />
            <FeatureItem icon={BookOpen} title="Manajemen Akademik" description="Atur mata pelajaran, kelas, dan kurikulum." />
            <FeatureItem icon={FileText} title="Penilaian & Laporan" description="Sistem penilaian yang fleksibel dan otomatis." />
          </CardContent>
        </Card>
      </aside>

      {/* Main Content */}
      <section className="lg:col-span-6 bg-gray-100 rounded-lg p-8 flex flex-col justify-center items-center text-center">
         <div className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tighter text-gray-900 sm:text-4xl xl:text-5xl/none">
              Platform Manajemen Sekolah Modern
            </h1>
            <p className="max-w-[600px] text-gray-500 md:text-xl">
              SIAKAD TKJ adalah solusi lengkap untuk mengelola data akademik, siswa, guru, dan aktivitas sekolah dalam satu platform terpusat.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center">
              <Button asChild size="lg">
                <Link href="/signup">Gabung Sekarang</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#features">Pelajari Lebih Lanjut</Link>
              </Button>
            </div>
          </div>
      </section>

      {/* Right Content */}
      <aside className="lg:col-span-3">
         <Card>
          <CardHeader>
            <CardTitle>Pengumuman</CardTitle>
            <CardDescription>Informasi terbaru dari sekolah.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">Pendaftaran siswa baru tahun ajaran 2024/2025 telah dibuka.</p>
            <p className="text-sm text-muted-foreground">Jadwal Ujian Akhir Semester akan segera diumumkan.</p>
          </CardContent>
        </Card>
      </aside>
    </>
  );
}

function FeatureItem({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) {
    return (
        <div id="features" className="grid gap-1">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-full">
                    <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-md font-bold text-gray-900">{title}</h3>
            </div>
            <p className="text-sm text-gray-500 ml-10">
                {description}
            </p>
        </div>
    )
}
