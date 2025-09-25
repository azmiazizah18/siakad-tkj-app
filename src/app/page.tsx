
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { GraduationCap, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-600 font-body text-white">
      <header className="sticky top-0 z-50 w-full bg-gray-800 shadow-md">
        <div className="container flex h-20 items-center">
          <div className="mr-8 flex items-center gap-2">
            <GraduationCap className="h-7 w-7 text-primary" />
            <span className="text-2xl font-bold tracking-tight text-white">
              SIAKAD TKJ SMK
            </span>
          </div>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link href="#" className="text-gray-300 transition-colors hover:text-white">Beranda</Link>
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-1 text-gray-300 hover:bg-gray-700 hover:text-white px-2">
                  Fitur
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white text-gray-800">
                <DropdownMenuItem asChild><Link href="#">Manajemen Siswa & Guru</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="#">Manajemen Kelas & Akademik</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="#">Penjadwalan Cerdas</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="#">Laporan & Analitik</Link></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Link href="#" className="text-gray-300 transition-colors hover:text-white">Tentang</Link>
            <Link href="#" className="text-gray-300 transition-colors hover:text-white">Kontak</Link>
          </nav>
          <div className="flex flex-1 items-center justify-end space-x-4">
             <Button asChild variant="ghost" className="text-white hover:bg-gray-700 hover:text-white">
              <Link href="/login">Masuk</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Daftar Sekarang</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container text-center">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-white">
              Platform Manajemen Sekolah Modern
            </h1>
            <p className="mx-auto max-w-[700px] text-gray-300 md:text-xl my-6">
              SIAKAD TKJ SMK adalah solusi lengkap untuk mengelola semua aspek sekolah Anda, dari data siswa hingga penjadwalan dan laporan.
            </p>
            <div className="flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/signup">Mulai Sekarang</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default LandingPage;
