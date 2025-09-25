
import { PageHeader } from '@/components/page-header';

export default function AboutPage() {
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
            <PageHeader title="Tentang SIAKAD TKJ" description="Mengenal lebih jauh tentang platform kami." />
            <div className="prose lg:prose-xl max-w-none">
                <p>
                    SIAKAD TKJ adalah sebuah Sistem Informasi Akademik yang dirancang khusus untuk program keahlian Teknik Komputer dan Jaringan (TKJ) di Sekolah Menengah Kejuruan (SMK). Platform ini bertujuan untuk menjadi solusi digital terintegrasi yang memudahkan pengelolaan berbagai aspek akademik dan administrasi sekolah.
                </p>
                <h2>Misi Kami</h2>
                <p>
                    Misi kami adalah memberdayakan sekolah dengan teknologi modern untuk menciptakan proses belajar-mengajar yang lebih efisien, transparan, dan kolaboratif. Kami percaya bahwa dengan sistem yang terorganisir dengan baik, guru dapat lebih fokus pada pengajaran, siswa dapat memantau perkembangan akademis mereka dengan mudah, dan admin sekolah dapat mengelola data dengan lebih efektif.
                </p>
                <h2>Fitur Utama</h2>
                <ul className="list-disc pl-5">
                    <li><strong>Manajemen Terpusat:</strong> Kelola data siswa, guru, kelas, dan mata pelajaran dalam satu dasbor yang intuitif.</li>
                    <li><strong>Portal Peran:</strong> Dasbor terpisah untuk Admin, Guru, dan Siswa, masing-masing dengan fitur yang disesuaikan dengan kebutuhannya.</li>
                    <li><strong>Fleksibilitas Akademik:</strong> Atur jadwal pelajaran, kelola absensi, dan masukkan nilai dengan mudah.</li>
                    <li><strong>Laporan Otomatis:</strong> Hasilkan laporan kemajuan siswa, rekapitulasi kehadiran, dan transkrip nilai secara otomatis.</li>
                </ul>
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
