
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ChevronDown, GraduationCap, School, BookOpen, User, BarChart, FileText } from 'lucide-react';
import { Logo } from '@/components/logo';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-body">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-white border-b shadow-sm">
        <Link href="/" className="flex items-center justify-center">
          <Logo />
        </Link>
        <nav className="ml-auto hidden lg:flex gap-6 items-center">
          <Link href="#" className="text-sm font-medium text-gray-600 hover:text-primary">
            Beranda
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-primary">
                Fitur <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem>Manajemen Siswa & Guru</DropdownMenuItem>
              <DropdownMenuItem>Manajemen Kelas & Akademik</DropdownMenuItem>
              <DropdownMenuItem>Absensi & Penilaian</DropdownMenuItem>
              <DropdownMenuItem>Jadwal & Kalender</DropdownMenuItem>
              <DropdownMenuItem>Laporan & Analitik</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Link href="#" className="text-sm font-medium text-gray-600 hover:text-primary">
            Tentang
          </Link>
          <Link href="#" className="text-sm font-medium text-gray-600 hover:text-primary">
            Kontak
          </Link>
          <Button asChild variant="outline">
            <Link href="/login">Masuk</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Daftar Sekarang</Link>
          </Button>
        </nav>
        <Button variant="ghost" size="icon" className="ml-auto lg:hidden">
          <MenuIcon className="h-6 w-6" />
        </Button>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gray-100">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter text-gray-900 sm:text-5xl xl:text-6xl/none">
                    Platform Manajemen Sekolah Modern
                  </h1>
                  <p className="max-w-[600px] text-gray-500 md:text-xl">
                    SIAKAD TKJ adalah solusi lengkap untuk mengelola data akademik, siswa, guru, dan aktivitas sekolah dalam satu platform terpusat.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/signup">Mulai Sekarang</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="#">Pelajari Lebih Lanjut</Link>
                  </Button>
                </div>
              </div>
              <div className="hidden lg:block">
                 <School className="w-full h-auto text-primary opacity-10" size={400}/>
              </div>
            </div>
          </div>
        </section>
        
        <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                 <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <div className="space-y-2">
                        <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Fitur Utama</div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gray-900">Semua yang Anda Butuhkan</h2>
                        <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Platform kami menyediakan alat yang komprehensif untuk menyederhanakan administrasi sekolah dan meningkatkan pengalaman belajar.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3">
                    <FeatureCard icon={User} title="Manajemen Pengguna" description="Kelola profil siswa, guru, dan admin dengan mudah. Atur peran dan hak akses untuk setiap pengguna." />
                    <FeatureCard icon={BookOpen} title="Manajemen Akademik" description="Atur mata pelajaran, kelas, dan kurikulum. Pantau kemajuan akademik siswa secara real-time." />
                    <FeatureCard icon={FileText} title="Penilaian & Laporan" description="Sistem penilaian yang fleksibel untuk tugas, ujian, dan absensi. Hasilkan laporan nilai otomatis." />
                </div>
            </div>
        </section>

      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-white">
        <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} SIAKAD TKJ. Hak Cipta Dilindungi.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4 text-gray-600">
            Ketentuan Layanan
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4 text-gray-600">
            Kebijakan Privasi
          </Link>
        </nav>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) {
    return (
        <div className="grid gap-1">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-full">
                    <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{title}</h3>
            </div>
            <p className="text-sm text-gray-500">
                {description}
            </p>
        </div>
    )
}

function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}
