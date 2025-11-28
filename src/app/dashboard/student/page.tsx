import { PageHeader } from "@/components/page-header";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { mockSchedule, mockGrades, mockAttendance } from "@/lib/mock-data";
import { Calendar, ClipboardCheck, Percent } from "lucide-react";

export default function StudentDashboardPage() {
  return (
    <div className="container mx-auto py-4">
      <PageHeader title="Dashboard Siswa" description="Selamat datang, Budi! Berikut adalah ringkasan akademis Anda." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Jadwal Hari Ini</CardTitle>
            <Calendar className="h-5 w-5 text-muted-foreground"/>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                {mockSchedule.map((item) => (
                  <TableRow key={item.time}>
                    <TableCell className="font-medium w-1/3">{item.time}</TableCell>
                    <TableCell>
                      <div>{item.courseName}</div>
                      <div className="text-sm text-muted-foreground">{item.courseCode}</div>
                    </TableCell>
                    <TableCell className="text-right">{item.location}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader  className="flex flex-row items-center justify-between">
              <CardTitle>Nilai Terbaru</CardTitle>
               <ClipboardCheck className="h-5 w-5 text-muted-foreground"/>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mata Pelajaran</TableHead>
                    <TableHead className="text-right">Nilai</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockGrades.slice(0, 5).map((grade) => (
                    <TableRow key={grade.courseCode}>
                      <TableCell>
                        <div className="font-medium">{grade.courseName}</div>
                        <div className="text-sm text-muted-foreground">{grade.courseCode}</div>
                      </TableCell>
                      <TableCell className="text-right font-bold text-lg text-primary">{grade.grade}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Ringkasan Kehadiran</CardTitle>
                <CardDescription>Semester Ganjil 2023</CardDescription>
              </div>
              <Percent className="h-5 w-5 text-muted-foreground"/>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockAttendance.map((att) => {
                const percentage = Math.round((att.attendedClasses / att.totalClasses) * 100);
                return (
                  <div key={att.courseName}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">{att.courseName}</span>
                      <span className="text-sm text-muted-foreground">{percentage}%</span>
                    </div>
                    <Progress value={percentage} aria-label={`${att.courseName} attendance`} />
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
