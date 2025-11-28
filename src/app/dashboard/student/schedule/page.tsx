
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
import { mockSchedule } from "@/lib/mock-data";
import { Calendar } from "lucide-react";

export default function SchedulePage() {
  const allWeekSchedule = [
    ...mockSchedule,
    { time: '13:00 - 14:30', courseName: 'Keamanan Jaringan', courseCode: 'INF202', location: 'Lab TKJ 1' },
    { time: '14:30 - 16:00', courseName: 'Praktikum Jaringan', courseCode: 'INF102P', location: 'Lab TKJ 2' },
  ]

  return (
    <div className="container mx-auto p-4 md:p-6">
      <PageHeader
        title="Jadwal Pelajaran"
        description="Berikut adalah jadwal pelajaran Anda untuk minggu ini."
      />
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Jadwal Minggu Ini</CardTitle>
          <Calendar className="h-5 w-5 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/4">Waktu</TableHead>
                <TableHead>Mata Pelajaran</TableHead>
                <TableHead className="text-right">Lokasi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allWeekSchedule.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{item.time}</TableCell>
                  <TableCell>
                    <div>{item.courseName}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.courseCode}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">{item.location}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
