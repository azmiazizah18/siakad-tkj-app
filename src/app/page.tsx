
"use client";

import { GraduationCap, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#343a40] p-4 font-body text-white">
      <div className="text-center space-y-8">
        
        {/* Header */}
        <div className="flex justify-center items-center gap-4">
          <GraduationCap className="h-16 w-16 text-yellow-400" />
          <div>
            <h1 className="text-5xl font-bold text-white">SIAKAD TKJ</h1>
            <p className="text-xl text-gray-300">Sistem Informasi Akademik Terpadu</p>
          </div>
        </div>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-gray-300">
          Selamat datang di Sistem Informasi Akademik SMKN 1 Karawang. Platform terpusat untuk mengelola semua kebutuhan akademik Anda, mulai dari jadwal, nilai, hingga absensi.
        </p>

        {/* Call to Action */}
        <div className="flex justify-center gap-4">
          <Link href="/login" passHref>
            <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700">
              Masuk Sekarang <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/signup" passHref>
            <Button size="lg" variant="outline" className="bg-transparent border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black">
              Buat Akun
            </Button>
          </Link>
        </div>

      </div>
      <footer className="absolute bottom-8 text-center text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()} SIAKAD TKJ. Dibuat untuk SMKN 1 Karawang.</p>
      </footer>
    </main>
  );
}
