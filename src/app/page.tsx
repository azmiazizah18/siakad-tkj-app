
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GraduationCap, LayoutDashboard, Award, UserCheck, ArrowRight, BrainCircuit, School, Users } from "lucide-react";
import Image from "next/image";
import { Logo } from "@/components/logo";
import { placeholderImages } from "@/lib/placeholder-images.json";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <Logo />
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium ml-10">
            <Link href="#fitur" className="transition-colors hover:text-primary">
              Fitur
            </Link>
            <Link href="#tentang" className="transition-colors hover:text-primary">
              Tentang
            </Link>
            <Link href="#kontak" className="transition-colors hover:text-primary">
              Kontak
            </Link>
          </nav>
          <div className="flex flex-1 items-center justify-end space-x-4">
            <Button asChild>
              <Link href="/login">
                Masuk
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-blue-50/30">
           <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
           <div className="container relative z-10 text-center">
            <Badge variant="secondary" className="mb-4">
               Sistem Informasi Akademik Modern
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
              Manajemen Sekolah Lebih Mudah dengan SIAKAD TKJ
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
              Solusi terintegrasi untuk mengelola data siswa, guru, kelas, dan penilaian dengan efisien. Fokus pada pendidikan, kami urus administrasinya.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/login">Mulai Sekarang</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#fitur">Pelajari Lebih Lanjut</Link>
              </Button>
            </div>
             <div className="mt-12 relative">
                <div className="absolute -inset-2 rounded-xl bg-gradient-to-r from-primary to-blue-500 blur-lg opacity-50"></div>
                <Image
                    src={placeholderImages.dashboardAdmin.src}
                    alt={placeholderImages.dashboardAdmin.alt}
                    width={1000}
                    height={600}
                    className="rounded-xl shadow-2xl mx-auto relative z-10"
                    data-ai-hint={placeholderImages.dashboardAdmin.hint}
                    priority
                />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="fitur" className="py-20 md:py-28">
          <div className="container">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold">
                Fitur Unggulan untuk Semua Peran
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                Dirancang untuk memenuhi kebutuhan unik admin, guru, dan siswa dalam satu platform yang mudah digunakan.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <FeatureCard
                icon={<LayoutDashboard className="h-8 w-8 text-primary" />}
                title="Dasbor Terpusat"
                description="Pantau semua aktivitas sekolah, mulai dari statistik siswa hingga jadwal pelajaran, dalam satu tampilan."
              />
              <FeatureCard
                icon={<Award className="h-8 w-8 text-primary" />}
                title="Manajemen Nilai"
                description="Guru dapat dengan mudah memasukkan nilai, dan siswa dapat melihat transkrip mereka secara real-time."
              />
              <FeatureCard
                icon={<UserCheck className="h-8 w-8 text-primary" />}
                title="Pemantauan Absensi"
                description="Catat dan kelola kehadiran siswa dengan cepat dan akurat, mengurangi pekerjaan administratif manual."
              />
               <FeatureCard
                icon={<BrainCircuit className="h-8 w-8 text-primary" />}
                title="Asisten AI Cerdas"
                description="Dapatkan rekomendasi untuk memperbarui materi ajar Anda agar tetap relevan dengan perkembangan terkini."
              />
                <FeatureCard
                icon={<School className="h-8 w-8 text-primary" />}
                title="Pengelolaan Kelas"
                description="Atur kelas, tetapkan guru, dan kelola daftar siswa dengan mudah melalui antarmuka yang intuitif."
              />
               <FeatureCard
                icon={<Users className="h-8 w-8 text-primary" />}
                title="Portal Multi-Peran"
                description="Akses yang disesuaikan untuk admin, guru, dan siswa, memastikan setiap orang mendapatkan informasi yang mereka butuhkan."
              />
            </div>
          </div>
        </section>

         {/* CTA Section */}
        <section id="kontak" className="bg-muted py-20 md:py-28">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold">
              Siap Mengubah Manajemen Sekolah Anda?
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              Bergabunglah dengan sekolah-sekolah yang telah bertransformasi secara digital. Coba SIAKAD TKJ hari ini.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/signup">Daftar Gratis</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <Logo />
            <p className="mt-2 text-sm text-muted-foreground">&copy; {new Date().getFullYear()} SIAKAD TKJ. All rights reserved.</p>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
              Kebijakan Privasi
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}


function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-lg border bg-card shadow-sm transition-transform transform hover:-translate-y-2">
      <div className="flex items-center justify-center w-14 h-14 mb-4 rounded-full bg-primary/10">
        {icon}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 text-muted-foreground">{description}</p>
    </div>
  );
}

function Badge({ children, className, variant }: { children: React.ReactNode; className?: string; variant?: "default" | "secondary" | "destructive" | "outline" | null | undefined }) {
  return (
    <div className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${variant === 'secondary' ? 'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'border-transparent bg-primary text-primary-foreground hover:bg-primary/80'} ${className}`}>
      {children}
    </div>
  );
}

// Minimal CSS in JS for the grid pattern
const styles = `
  .bg-grid-pattern {
    background-image: linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px);
    background-size: 2rem 2rem;
  }
`;

// Inject styles into the head
if (typeof window !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}
