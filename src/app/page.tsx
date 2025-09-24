
"use client";

import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";
import Link from "next/link";


export default function LandingPage() {

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#343a40] p-4 font-body text-white">
      <div className="w-full max-w-2xl rounded-lg bg-[#2c3e50] p-8 md:p-12 shadow-2xl text-center">
        
        <div className="flex justify-center items-center gap-3 mb-4">
          <GraduationCap className="h-12 w-12 text-yellow-400" />
          <div>
            <h1 className="text-3xl font-bold text-white">SIAKAD TKJ</h1>
            <p className="text-lg text-gray-300">Sistem Informasi Akademik Terpadu</p>
          </div>
        </div>

        <p className="text-gray-300 text-sm mb-8">
          Selamat datang di Sistem Informasi Akademik (SIAKAD) untuk jurusan Teknik Komputer dan Jaringan. Silakan masuk untuk mengakses dasbor Anda.
        </p>

        <Link href="/login" passHref>
          <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700">
            Masuk ke Akun Anda
          </Button>
        </Link>
      
      </div>
       <footer className="mt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} SIAKAD TKJ. Dibuat untuk SMKN 1 Karawang.</p>
        </footer>
    </main>
  );
}
