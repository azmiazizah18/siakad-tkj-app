
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent } from '@/components/ui/card';

export default function ContactPage() {
  return (
    <>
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
    </>
  );
}
