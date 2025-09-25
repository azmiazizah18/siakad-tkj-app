
"use client";

import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, ChevronDown, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { Logo } from '@/components/logo';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useRouter } from 'next/navigation';
import type { FormEvent } from 'react';

export default function ContactPage() {
  const router = useRouter();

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

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
        {/* Header */}
        <header className="px-4 lg:px-6 h-16 flex items-center justify-end bg-white border-b shadow-sm z-10">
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
          <div className="container mx-auto flex items-center justify-between px-4 h-14">
            <div className="flex items-center justify-start flex-1">
              <Link href="/" className="flex items-center justify-center mr-6">
                <Logo />
              </Link>
            </div>
            
            <div className="flex items-center justify-center flex-1 gap-6">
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

            <div className="flex items-center justify-end flex-1 gap-4">
              <form onSubmit={handleSearch} className="relative max-w-xs w-full">
                <Input
                  type="search"
                  name="search"
                  placeholder="Cari..."
                  className="pl-4 pr-12 h-10 rounded-full"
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
                {/* Left Content Placeholder */}
                <aside className="hidden lg:block lg:col-span-3">
                     <div className="sticky top-20 space-y-6">
                        {/* You can add relevant cards or navigation here */}
                    </div>
                </aside>

                {/* Main Content */}
                <section className="lg:col-span-6">
                    <PageHeader title="Hubungi Kami" description="Kami siap membantu Anda. Hubungi kami melalui detail di bawah ini." />
                    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                        <Card>
                            <CardContent className="pt-6">
                                <h3 className="text-lg font-semibold mb-4">Kirim Pesan</h3>
                                <form className="space-y-4">
                                    <Input placeholder="Nama Anda" />
                                    <Input type="email" placeholder="Email Anda" />
                                    <Input placeholder="Subjek" />
                                    <textarea className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Pesan Anda"></textarea>
                                    <Button>Kirim Pesan</Button>
                                </form>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardContent className="pt-6 space-y-4">
                                 <h3 className="text-lg font-semibold mb-4">Informasi Kontak</h3>
                                <div className="flex items-start gap-4">
                                    <Mail className="h-5 w-5 text-primary mt-1" />
                                    <div>
                                        <h4 className="font-medium">Email</h4>
                                        <p className="text-muted-foreground">info@siakadtkj.com</p>
                                    </div>
                                </div>
                                 <div className="flex items-start gap-4">
                                    <Phone className="h-5 w-5 text-primary mt-1" />
                                    <div>
                                        <h4 className="font-medium">Telepon</h4>
                                        <p className="text-muted-foreground">(021) 123-4567</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <MapPin className="h-5 w-5 text-primary mt-1" />
                                    <div>
                                        <h4 className="font-medium">Alamat</h4>
                                        <p className="text-muted-foreground">Jl. Pendidikan No. 1, Karawang, Jawa Barat, Indonesia</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </section>

                {/* Right Content Placeholder */}
                <aside className="hidden lg:block lg:col-span-3">
                     <div className="sticky top-20 space-y-6">
                        {/* You can add relevant cards or navigation here */}
                    </div>
                </aside>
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
  );
}
