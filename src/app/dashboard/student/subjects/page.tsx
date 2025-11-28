
import { PageHeader } from "@/components/page-header";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { BookOpen, Star } from "lucide-react";
import { mockCourses, mockLecturers } from "@/lib/mock-data";

export default function SubjectsPage() {
  // In a real app, you'd fetch the subjects for the logged-in student.
  // For this prototype, we'll display all mock courses.
  const studentCourses = mockCourses;

  return (
    <div className="container mx-auto py-4">
      <PageHeader
        title="Mata Pelajaran Saya"
        description="Berikut adalah daftar mata pelajaran yang Anda ikuti semester ini."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {studentCourses.map((course) => {
          // Find the lecturer for the course from mock data
          const lecturer = mockLecturers.find(l => 
            mockClassrooms.some(c => c.courseName === course.name && c.lecturerName === l.name)
          );

          return (
            <Card key={course.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{course.name}</CardTitle>
                    <BookOpen className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardDescription>{course.code}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-muted-foreground">
                    <Star className="h-4 w-4 mr-2" />
                    <span>{course.credits} SKS</span>
                </div>
                {lecturer && (
                    <p className="text-sm text-muted-foreground mt-2">
                        Guru: {lecturer.name.split(',')[0]}
                    </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// Find a classroom that teaches a certain course to find the lecturer.
const mockClassrooms = [
    {
        id: "CLASS-001",
        className: "XI TKJ 1",
        courseName: "Dasar Dasar Pemrograman",
        lecturerName: "Dedi Suandi Setiawan, S.Pd., M.Pd.",
        studentCount: 36,
        imageUrl: "https://picsum.photos/seed/class-1/600/400",
        imageHint: "coding classroom",
    },
    {
        id: "CLASS-002",
        className: "XI TKJ 2",
        courseName: "Jaringan Komputer",
        lecturerName: "Ahmad Bustomi Sahrul, S.Pd.",
        studentCount: 34,
        imageUrl: "https://picsum.photos/seed/class-2/600/400",
        imageHint: "network server",
    },
    {
        id: "CLASS-003",
        className: "XII TKJ 1",
        courseName: "Keamanan Jaringan",
        lecturerName: "Ahmad Sanusi, S.Kom., M.Sos.",
        studentCount: 35,
        imageUrl: "https://picsum.photos/seed/class-3/600/400",
        imageHint: "cyber security",
    },
];

