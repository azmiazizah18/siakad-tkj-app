
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ChevronDown, Search } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Input } from '@/components/ui/input';


export const metadata: Metadata = {
  title: 'SIAKAD TKJ | School Management System',
  description: 'A comprehensive school management system for admins, students, and lecturers.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // We only show the public layout for non-dashboard pages.
  // A more robust solution might use route groups, but this works for now.
  // This logic is now simplified as we assume this layout is for public pages.
  // The dashboard will have its own layout.

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
         <div className="flex flex-col min-h-screen bg-gray-50">
            {/* Header */}
            <header className="px-4 lg:px-6 h-16 flex items-center justify-between bg-white border-b shadow-sm z-10">
              <Link href="/" className="flex items-center justify-center">
                <Logo />
              </Link>
              <div className="flex-1 max-w-xl mx-4">
                <div className="relative">
                  <Input
                    type="search"
                    placeholder="Cari..."
                    className="pl-4 pr-12 h-10 rounded-full"
                  />
                  <Button type="submit" size="icon" className="absolute right-0 top-0 h-10 w-10 rounded-full">
                    <Search className="h-5 w-5" />
                    <span className="sr-only">Cari</span>
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Button asChild variant="outline">
                  <Link href="/login">Masuk</Link>
                </Button>
                <Button asChild>
                  <Link href="/signup">Daftar Sekarang</Link>
                </Button>
              </div>
            </header>

            {/* Navigation Menu */}
            <nav className="sticky top-0 w-full bg-white shadow-md z-10">
              <div className="container mx-auto flex items-center justify-center px-4 h-14">
                <div className="flex gap-6 items-center">
                  <Link href="/" className="text-sm font-medium text-gray-600 hover:text-primary">
                    Beranda
                  </Link>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-primary">
                        Fitur <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-56">
                      <DropdownMenuItem asChild><Link href="/login?role=student">Manajemen Siswa</Link></DropdownMenuItem>
                      <DropdownMenuItem asChild><Link href="/login?role=lecturer">Manajemen Guru</Link></DropdownMenuItem>
                      <DropdownMenuItem asChild><Link href="/login?role=admin">Manajemen Kelas & Akademik</Link></DropdownMenuItem>
                      <DropdownMenuItem asChild><Link href="/login?role=lecturer">Absensi & Penilaian</Link></DropdownMenuItem>
                      <DropdownMenuItem asChild><Link href="/login?role=student">Jadwal & Kalender</Link></DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-primary">
                    Tentang
                  </Link>
                  <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-primary">
                    Kontak
                  </Link>
                </div>
              </div>
            </nav>

            {/* Main Body */}
            <main className="flex-1 py-8 lg:py-12">
              <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
                {children}
              </div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t mt-auto">
              <div className="container mx-auto py-12 px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div className="space-y-4 md:col-span-1">
                    <Link href="/">
                      <Logo />
                    </Link>
                    <p className="text-sm text-gray-500">
                      Solusi digital untuk manajemen akademik yang efisien dan terintegrasi.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:col-span-3">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-800">Produk</h4>
                      <nav className="flex flex-col space-y-2">
                        <Link href="#" className="text-sm text-gray-600 hover:text-primary">Fitur</Link>
                        <Link href="#" className="text-sm text-gray-600 hover:text-primary">Harga</Link>
                        <Link href="#" className="text-sm text-gray-600 hover:text-primary">Demo</Link>
                      </nav>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-800">Perusahaan</h4>
                      <nav className="flex flex-col space-y-2">
                        <Link href="/about" className="text-sm text-gray-600 hover:text-primary">Tentang Kami</Link>
                        <Link href="#" className="text-sm text-gray-600 hover:text-primary">Karir</Link>
                        <Link href="/contact" className="text-sm text-gray-600 hover:text-primary">Kontak</Link>
                      </nav>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-800">Legal</h4>
                      <nav className="flex flex-col space-y-2">
                        <Link href="#" className="text-sm text-gray-600 hover:text-primary">Kebijakan Privasi</Link>
                        <Link href="#" className="text-sm text-gray-600 hover:text-primary">Ketentuan Layanan</Link>
                      </nav>
                    </div>
                  </div>
                </div>
                <div className="mt-8 border-t pt-6 flex flex-col sm:flex-row items-center justify-between">
                  <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} SIAKAD TKJ. Hak Cipta Dilindungi.</p>
                </div>
              </div>
            </footer>
          </div>
        <Toaster />
      </body>
    </html>
  );
}
