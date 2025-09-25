
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ChevronDown, Search, User, BookOpen, FileText, Calendar } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { LandingAuthForm } from '@/components/landing-auth-form';
import { useRouter, usePathname } from 'next/navigation';
import type { FormEvent } from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export default function LandingPage() {
  const router = useRouter();
  const pathname = usePathname();

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const query = formData.get('search') as string;
    const lowerCaseQuery = query.toLowerCase();

    // Simple keyword-based routing for prototype
    const routes: { [key: string]: string } = {
      'siswa': '/dashboard/admin/students',
      'guru': '/dashboard/admin/lecturers',
      'kelas': '/dashboard/admin/classes',
      'jadwal': '/dashboard/admin/schedule',
      'nilai': '/dashboard/student/grades',
    };

    const foundRoute = Object.keys(routes).find(key => lowerCaseQuery.includes(key));

    if (foundRoute) {
      router.push(routes[foundRoute]);
    } else {
      alert("Maaf, yang Anda cari tidak ada di sini");
    }
  };
  
  const navLinkClasses = "px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 rounded-md";
  const activeLinkClasses = "bg-primary text-primary-foreground";

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Navigation Menu */}
      <nav className="sticky top-0 w-full bg-gray-800 z-10">
        <div className="container mx-auto flex items-center justify-between px-4 h-14">
            <div className="flex items-center justify-start flex-1">
                <Link href="/" className="flex items-center justify-center mr-6">
                    <Logo />
                </Link>
            </div>

            <div className="flex items-center justify-center flex-1 gap-2">
                <Link href="/" className={cn(navLinkClasses, pathname === '/' && activeLinkClasses)}>
                    Beranda
                </Link>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                         <Button variant="ghost" className="flex items-center gap-1 text-sm font-medium text-white hover:bg-primary/90 hover:text-white">
                            Fitur <ChevronDown className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-56">
                        <DropdownMenuItem asChild><Link href="/features/user-management">Manajemen Pengguna</Link></DropdownMenuItem>
                        <DropdownMenuItem asChild><Link href="/features/academic-management">Manajemen Kelas & Akademik</Link></DropdownMenuItem>
                        <DropdownMenuItem asChild><Link href="/features/grading-reporting">Penilaian & Laporan</Link></DropdownMenuItem>
                        <DropdownMenuItem asChild><Link href="/features/schedule-calendar">Jadwal & Kalender</Link></DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <Link href="/about" className={cn(navLinkClasses, pathname === '/about' && activeLinkClasses)}>
                  Tentang
                </Link>
                <Link href="/contact" className={cn(navLinkClasses, pathname === '/contact' && activeLinkClasses)}>
                  Kontak
                </Link>
            </div>

            <div className="flex items-center justify-end flex-1 gap-4">
                <form onSubmit={handleSearch} className="relative max-w-xs w-full">
                <Input
                    type="search"
                    name="search"
                    placeholder="Cari..."
                    className="pl-4 pr-12 h-10 rounded-full bg-gray-700 border-gray-600 text-white"
                />
                <Button type="submit" size="icon" className="absolute right-0 top-0 h-10 w-10 rounded-full">
                    <Search className="h-5 w-5" />
                    <span className="sr-only">Cari</span>
                </Button>
                </form>
            </div>
        </div>
      </nav>

      {/* Main Body */}
      <main className="flex-1 py-8 lg:py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Content */}
            <aside className="lg:col-span-3 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Fitur Unggulan</CardTitle>
                  <CardDescription>Jelajahi kemampuan inti platform kami.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Link href="/features/user-management" className="block hover:bg-gray-100 rounded-lg p-2">
                    <FeatureItem icon={User} title="Manajemen Pengguna" description="Kelola profil siswa, guru, dan admin dengan mudah." />
                  </Link>
                   <Link href="/features/academic-management" className="block hover:bg-gray-100 rounded-lg p-2">
                    <FeatureItem icon={BookOpen} title="Manajemen Akademik" description="Atur mata pelajaran, kelas, dan kurikulum." />
                  </Link>
                  <Link href="/features/grading-reporting" className="block hover:bg-gray-100 rounded-lg p-2">
                    <FeatureItem icon={FileText} title="Penilaian & Laporan" description="Sistem penilaian yang fleksibel dan otomatis." />
                  </Link>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Jadwal dan Kalender</CardTitle>
                  <CardDescription>Lihat jadwal pelajaran dan acara sekolah.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-full">
                          <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <p className="text-sm text-gray-500">
                          Akses jadwal kelas dan kalender akademik terpusat untuk semua pengguna.
                      </p>
                  </div>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/features/schedule-calendar">Lihat Jadwal</Link>
                  </Button>
                </CardContent>
              </Card>
            </aside>

            {/* Main Content */}
            <section className="relative lg:col-span-6 rounded-lg overflow-hidden flex flex-col justify-center items-center text-center p-8">
               <Image
                src="https://storage.googleapis.com/aifirebase.appspot.com/project-assets/firebase-tkj/SIAKAD_TKJ_DATA_AKCISMIX_SISWA_Queu_Aeriou_Jose_B556_26_Ja_Sloor_ARTINIPES_SSEGLAH_Rogation_lartw_Rapet_Omu_X.png"
                alt="Seseorang menggunakan tablet dengan aplikasi SIAKAD TKJ di ruang kelas"
                fill
                className="object-cover"
                data-ai-hint="classroom technology"
               />
               <div className="absolute inset-0 bg-black/50" />
               <div className="relative z-10 space-y-4">
                  <h1 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl xl:text-5xl/none">
                    Platform Manajemen Sekolah Modern
                  </h1>
                  <p className="max-w-[600px] text-gray-200 md:text-xl">
                    SIAKAD TKJ adalah solusi lengkap untuk mengelola data akademik, siswa, guru, dan aktivitas sekolah dalam satu platform terpusat.
                  </p>
                  <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center">
                    <Button asChild size="lg">
                      <Link href="/signup">Gabung Sekarang</Link>
                    </Button>
                    <Button asChild variant="secondary" size="lg">
                      <Link href="#features">Pelajari Lebih Lanjut</Link>
                    </Button>
                  </div>
                </div>
            </section>

            {/* Right Content */}
            <aside className="lg:col-span-3 space-y-8">
               <LandingAuthForm />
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
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 mt-auto">
        <div className="container mx-auto py-12 px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4 md:col-span-1">
              <Link href="/">
                <Logo />
              </Link>
              <p className="text-sm text-gray-400">
                Solusi digital untuk manajemen akademik yang efisien dan terintegrasi.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:col-span-3">
              <div className="space-y-4">
                <h4 className="font-semibold text-white">Produk</h4>
                <nav className="flex flex-col space-y-2">
                  <Link href="#" className="text-sm text-gray-300 hover:text-primary">Fitur</Link>
                  <Link href="#" className="text-sm text-gray-300 hover:text-primary">Harga</Link>
                  <Link href="#" className="text-sm text-gray-300 hover:text-primary">Demo</Link>
                </nav>
              </div>
              <div className="space-y-4">
                <h4 className="font-semibold text-white">Perusahaan</h4>
                <nav className="flex flex-col space-y-2">
                  <Link href="/about" className="text-sm text-gray-300 hover:text-primary">Tentang Kami</Link>
                  <Link href="#" className="text-sm text-gray-300 hover:text-primary">Karir</Link>
                  <Link href="/contact" className="text-sm text-gray-300 hover:text-primary">Kontak</Link>
                </nav>
              </div>
              <div className="space-y-4">
                <h4 className="font-semibold text-white">Legal</h4>
                <nav className="flex flex-col space-y-2">
                  <Link href="#" className="text-sm text-gray-300 hover:text-primary">Kebijakan Privasi</Link>
                  <Link href="#" className="text-sm text-gray-300 hover:text-primary">Ketentuan Layanan</Link>
                </nav>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-700 pt-6 flex flex-col sm:flex-row items-center justify-between">
            <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} SIAKAD TKJ. Hak Cipta Dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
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

    