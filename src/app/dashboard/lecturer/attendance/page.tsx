import { PageHeader } from "@/components/page-header";

export default function LecturerAttendancePage() {
  return (
    <div className="container mx-auto py-4">
      <PageHeader
        title="Pengelolaan Absensi"
        description="Catat dan pantau kehadiran siswa untuk setiap mata pelajaran."
      />
      <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
        <p className="text-muted-foreground">Halaman pengelolaan absensi akan segera tersedia.</p>
      </div>
    </div>
  );
}
