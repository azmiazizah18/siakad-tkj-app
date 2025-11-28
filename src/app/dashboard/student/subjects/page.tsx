

"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { mockCourses, initialCourseData } from "@/lib/mock-data";
import Image from 'next/image';
import Link from "next/link";
import type { Course } from "@/lib/types";

// Helper function to calculate progress from course data
const calculateProgress = (courseData: typeof initialCourseData): number => {
    const allItems = courseData.sessions.flatMap(s => s.items);
    const completedItemsCount = allItems.filter(item => item.completed).length;
    const totalItemsCount = allItems.length;
    return totalItemsCount > 0 ? (completedItemsCount / totalItemsCount) * 100 : 0;
};

// Represents a map from courseId to its detailed data including progress
type CourseProgressData = {
    [courseId: string]: typeof initialCourseData;
};

export default function SubjectsPage() {
    const [courseProgress, setCourseProgress] = useState<CourseProgressData>({});

    useEffect(() => {
        const studentCourses = mockCourses;
        const progressData: CourseProgressData = {};
        
        studentCourses.forEach(course => {
            const courseIdSlug = course.name.toLowerCase().replace(/\s+/g, '-');
            if (typeof window !== 'undefined') {
                const savedProgress = localStorage.getItem(`course-progress-${courseIdSlug}`);
                progressData[course.id] = savedProgress ? JSON.parse(savedProgress) : { ...initialCourseData, title: course.name };
            } else {
                 progressData[course.id] = { ...initialCourseData, title: course.name };
            }
        });
        
        setCourseProgress(progressData);
    }, []);

    const studentCourses = mockCourses;

  return (
    <div className="container mx-auto py-4">
      <PageHeader
        title="Mata Pelajaran Saya"
        description="Berikut adalah daftar mata pelajaran yang Anda ikuti semester ini."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {studentCourses.map((course, index) => {
          const courseIdSlug = course.name.toLowerCase().replace(/\s+/g, '-');
          const progressValue = courseProgress[course.id] ? calculateProgress(courseProgress[course.id]) : 0;
          const progressDisplay = Math.round(progressValue);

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
                            <span>{progressDisplay}%</span>
                        </div>
                        <Progress value={progressValue} aria-label={`${course.name} progress`} />
                    </div>
                </CardContent>
                <CardFooter className="border-t p-2 bg-muted/50">
                    <div className="flex w-full justify-end items-center gap-2">
                        <Button asChild variant="ghost" size="sm">
                            <Link href={`/dashboard/student/subjects/${courseIdSlug}`}>Overview</Link>
                        </Button>
                         <Button asChild size="sm">
                            <Link href={`/dashboard/student/subjects/${courseIdSlug}`}>Lanjut Belajar</Link>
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
