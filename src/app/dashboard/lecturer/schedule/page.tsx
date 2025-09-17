import { PageHeader } from "@/components/page-header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { mockSchedule, mockCourses } from "@/lib/mock-data";
import { Calendar, Clock, MapPin } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";


const lecturerSchedule = [
  { ...mockSchedule[0], class: "XI TKJ 2" }, // Jaringan Komputer
  { ...mockSchedule[1], class: "XI TKJ 1" }, // Dasar Dasar Pemrograman
  { time: '13:00 - 14:30', courseName: 'Keamanan Jaringan', courseCode: 'INF202', location: 'Lab TKJ 1', class: 'XI TKJ 1' },
];

export default function LecturerSchedulePage() {
  return (
    <div className="container mx-auto py-4">
      <PageHeader
        title="Jadwal Mengajar"
        description="Berikut adalah jadwal mengajar Anda untuk hari ini."
      />
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Jadwal Hari Ini</CardTitle>
          <Button asChild variant="ghost" size="icon">
            <Link href="/dashboard/lecturer/calendar">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <span className="sr-only">Tampilan Kalender</span>
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-1/4">Waktu</TableHead>
                  <TableHead>Mata Pelajaran</TableHead>
                  <TableHead>Kelas</TableHead>
                  <TableHead className="text-right">Lokasi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lecturerSchedule.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{item.time}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>{item.courseName}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.courseCode}
                      </div>
                    </TableCell>
                    <TableCell>{item.class}</TableCell>
                    <TableCell className="text-right">
                       <div className="flex items-center justify-end gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{item.location}</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
