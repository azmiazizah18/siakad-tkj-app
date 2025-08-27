import { PageHeader } from "@/components/page-header";

export default function LecturerGradingPage() {
  return (
    <div className="container mx-auto py-4">
      <PageHeader
        title="Pengelolaan Penilaian"
        description="Masukkan dan kelola nilai siswa untuk tugas, kuis, dan ujian."
      />
      <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
        <p className="text-muted-foreground">Halaman pengelolaan penilaian akan segera tersedia.</p>
      </div>
    </div>
  );
}
