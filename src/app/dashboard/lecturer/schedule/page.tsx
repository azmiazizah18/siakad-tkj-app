import { PageHeader } from "@/components/page-header";

export default function LecturerSchedulePage() {
  return (
    <div className="container mx-auto py-4">
      <PageHeader
        title="Pengelolaan Jadwal"
        description="Atur dan kelola jadwal mengajar Anda di sini."
      />
      <div className="flex items-center justify-center h-64 border-2 border-dashed rounded-lg">
        <p className="text-muted-foreground">Halaman pengelolaan jadwal akan segera tersedia.</p>
      </div>
    </div>
  );
}
