
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GraduationCap, LayoutDashboard, CheckCircle, BarChart, BrainCircuit, School, Users } from "lucide-react";
import placeholderImages from "@/lib/placeholder-images.json";

function FeatureCard({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) {
  return (
    <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-border">
      <div className="flex items-center gap-4 mb-4">
        <div className="bg-primary/10 p-3 rounded-full">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <h3 className="text-xl font-bold text-card-foreground">{title}</h3>
      </div>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

export default function LandingPage() {
  const { dashboardAdmin } = placeholderImages.placeholderImages;

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-20 px-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">SIAKAD TKJ</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="#fitur" className="hover:text-primary transition-colors">Fitur</Link>
            <Link href="#tentang" className="hover:text-primary transition-colors">Tentang</Link>
            <Link href="#kontak" className="hover:text-primary transition-colors">Kontak</Link>
          </nav>
          <Button asChild>
            <Link href="/login">Masuk</Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="py-20 md:py-32 bg-card/50">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-primary">
              Platform Manajemen Sekolah Modern
            </h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
              SIAKAD TKJ adalah solusi terintegrasi untuk mengelola semua aspek akademik, mulai dari data siswa, jadwal, hingga penilaian, semuanya dalam satu platform yang mudah digunakan.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/signup">Mulai Sekarang</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#fitur">Pelajari Lebih Lanjut</Link>
              </Button>
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section id="fitur" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Fitur Unggulan Kami</h2>
              <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                Dirancang untuk memenuhi kebutuhan administrasi, guru, dan siswa dengan teknologi terkini.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <FeatureCard icon={LayoutDashboard} title="Dasbor Terpusat" description="Satu tempat untuk melihat ringkasan data siswa, guru, kelas, dan statistik penting lainnya." />
              <FeatureCard icon={Users} title="Manajemen Pengguna" description="Kelola data siswa dan guru dengan mudah, termasuk penambahan, pengeditan, dan penghapusan data." />
              <FeatureCard icon={School} title="Pengelolaan Kelas" description="Atur kelas dan mata pelajaran dengan efisien. Tetapkan guru dan lihat siswa di setiap kelas." />
              <FeatureCard icon={CheckCircle} title="Pemantauan Absensi" description="Guru dapat dengan mudah mencatat dan memantau kehadiran siswa secara real-time." />
              <FeatureCard icon={BarChart} title="Penilaian Terintegrasi" description="Masukkan nilai tugas, kuis, dan ujian dalam sistem penilaian yang komprehensif dan mudah diakses." />
              <FeatureCard icon={BrainCircuit} title="Saran Berbasis AI" description="Manfaatkan AI untuk mendapatkan rekomendasi perbaikan materi ajar berdasarkan tren dan berita terkini." />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="tentang" className="py-20 md:py-28 bg-card/50">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-primary">Siap untuk Transformasi Digital Sekolah Anda?</h2>
                <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                    Bergabunglah dengan SIAKAD TKJ dan rasakan kemudahan mengelola kegiatan akademik secara efisien, transparan, dan modern.
                </p>
                <div className="mt-8">
                    <Button asChild size="lg">
                        <Link href="/signup">Daftar Gratis</Link>
                    </Button>
                </div>
            </div>
        </section>

      </main>

      {/* Footer */}
      <footer id="kontak" className="border-t border-border">
        <div className="container mx-auto py-8 px-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} SIAKAD TKJ. Dikembangkan untuk SMKN 1 Karawang.</p>
        </div>
      </footer>
    </div>
  );
}
