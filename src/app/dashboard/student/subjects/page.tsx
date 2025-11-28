
"use client";

import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { mockCourses } from "@/lib/mock-data";
import Image from 'next/image';
import Link from "next/link";

// In a real app, progress would be fetched per student.
const mockProgress = [
    { courseId: 'C001', progress: 43 },
    { courseId: 'C002', progress: 100 },
    { courseId: 'C003', progress: 100 },
    { courseId: 'C004', progress: 75 },
    { courseId: 'C005', progress: 20 },
];

export default function SubjectsPage() {
  const studentCourses = mockCourses;

  return (
    <div className="container mx-auto py-4">
      <PageHeader
        title="Mata Pelajaran Saya"
        description="Berikut adalah daftar mata pelajaran yang Anda ikuti semester ini."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {studentCourses.map((course, index) => {
          const progressData = mockProgress.find(p => p.courseId === course.id);
          const courseId = course.name.toLowerCase().replace(/\s+/g, '-');
          return (
            <Card key={course.id} className="flex flex-col overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="p-0 relative h-40">
                    <Image
                      src={`https://picsum.photos/seed/course-${index + 1}/600/400`}
                      alt={`Gambar header untuk ${course.name}`}
                      fill
                      style={{ objectFit: 'cover' }}
                      data-ai-hint="online course learning"
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-0 p-4">
                        <h3 className="text-xl font-bold text-white truncate">
                          {course.name}
                        </h3>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow p-4 space-y-3">
                    <div className="space-y-1">
                        <div className="flex justify-between items-center text-sm text-muted-foreground">
                            <span>Progress</span>
                            <span>{progressData?.progress ?? 0}%</span>
                        </div>
                        <Progress value={progressData?.progress ?? 0} aria-label={`${course.name} progress`} />
                    </div>
                </CardContent>
                <CardFooter className="border-t p-2 bg-muted/50">
                    <div className="flex w-full justify-end items-center gap-2">
                        <Button asChild variant="ghost" size="sm">
                            <Link href={`/dashboard/student/subjects/${courseId}`}>Overview</Link>
                        </Button>
                         <Button asChild size="sm">
                            <Link href={`/dashboard/student/subjects/${courseId}`}>Lanjut Belajar</Link>
                        </Button>
                    </div>
                </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

