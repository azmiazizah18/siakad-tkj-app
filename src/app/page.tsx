
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, GraduationCap, LayoutDashboard, School, Users } from 'lucide-react';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images.json';
import { Logo } from '@/components/logo';

function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            <Logo />
          </div>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link href="#fitur" className="text-muted-foreground transition-colors hover:text-foreground">Fitur</Link>
            <Link href="#tentang" className="text-muted-foreground transition-colors hover:text-foreground">Tentang</Link>
            <Link href="#kontak" className="text-muted-foreground transition-colors hover:text-foreground">Kontak</Link>
          </nav>
          <div className="flex flex-1 items-center justify-end space-x-4">
            <Button asChild>
              <Link href="/login">Masuk</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container text-center">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Platform Manajemen Sekolah Modern
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl my-6">
              SIAKAD TKJ menyediakan solusi terintegrasi untuk mengelola data siswa, guru, nilai, dan jadwal akademik dengan efisien dan mudah.
            </p>
            <div className="flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/signup">Mulai Sekarang</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#fitur">Pelajari Lebih Lanjut</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="fitur" className="py-12 md:py-24 bg-muted">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-12">Fitur Unggulan Kami</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <LayoutDashboard className="w-8 h-8 text-primary" />
                  <CardTitle>Dasbor Terpusat</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Akses cepat ke semua informasi penting sesuai dengan peran Anda—Admin, Guru, atau Siswa.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <Users className="w-8 h-8 text-primary" />
                  <CardTitle>Manajemen Siswa & Guru</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Kelola data siswa dan guru, termasuk pendaftaran, status, dan informasi kontak.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <School className="w-8 h-8 text-primary" />
                  <CardTitle>Pengelolaan Kelas & Jadwal</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Atur kelas, alokasikan guru, dan kelola jadwal pelajaran dengan mudah.</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <GraduationCap className="w-8 h-8 text-primary" />
                  <CardTitle>Penilaian & Absensi</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Guru dapat memasukkan nilai dan mencatat kehadiran siswa secara digital dan real-time.</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <BrainCircuit className="w-8 h-8 text-primary" />
                  <CardTitle>Saran Materi Berbasis AI</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Dapatkan rekomendasi cerdas untuk memperbarui materi ajar Anda agar selalu relevan.</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <LayoutDashboard className="w-8 h-8 text-primary" />
                  <CardTitle>Portal Siswa & Guru</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Setiap pengguna memiliki akses ke dasbor pribadi mereka untuk melihat jadwal, nilai, dan informasi relevan lainnya.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="tentang" className="py-12 md:py-24">
            <div className="container grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
                <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden">
                    <Image
                    src={placeholderImages.dashboardAdmin.src}
                    alt={placeholderImages.dashboardAdmin.alt}
                    fill
                    style={{ objectFit: 'cover' }}
                    data-ai-hint={placeholderImages.dashboardAdmin.hint}
                    />
                </div>
                <div className="space-y-4">
                    <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Tentang Kami</div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Dibuat untuk Efisiensi Pendidikan</h2>
                    <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    SIAKAD TKJ lahir dari kebutuhan untuk digitalisasi dan efisiensi dalam manajemen akademik di SMKN 1 Karawang. Kami berkomitmen untuk menyediakan platform yang andal, aman, dan mudah digunakan bagi seluruh komunitas sekolah.
                    </p>
                </div>
            </div>
        </section>
        
        <section className="py-12 md:py-24 bg-primary text-primary-foreground">
            <div className="container text-center">
                <h2 className="text-3xl font-bold">Siap Mengubah Cara Sekolah Anda Bekerja?</h2>
                <p className="mx-auto max-w-2xl mt-4 mb-8">
                Bergabunglah dengan ratusan pengguna yang telah merasakan kemudahan manajemen akademik dengan SIAKAD TKJ.
                </p>
                <Button asChild size="lg" variant="secondary">
                    <Link href="/signup">Daftar Gratis</Link>
                </Button>
            </div>
        </section>
      </main>

      <footer id="kontak" className="border-t">
        <div className="container py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <Logo />
            <p className="text-sm text-muted-foreground mt-2">&copy; {new Date().getFullYear()} SIAKAD TKJ. Hak Cipta Dilindungi.</p>
          </div>
          <div className="flex gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
