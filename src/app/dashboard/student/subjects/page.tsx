
"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { mockCourses, courseDataMap, mockClassrooms } from "@/lib/mock-data";
import Image from 'next/image';
import Link from "next/link";
import type { Course } from "@/lib/types";
import { cn } from "@/lib/utils";

// Helper function to calculate progress from course data
const calculateProgress = (courseData: typeof courseDataMap[string]): number => {
    if (!courseData || !courseData.sessions) return 0;
    const allItems = courseData.sessions.flatMap(s => s.items);
    const completedItemsCount = allItems.filter(item => item.completed).length;
    const totalItemsCount = allItems.length;
    return totalItemsCount > 0 ? (completedItemsCount / totalItemsCount) * 100 : 0;
};

// Represents a map from courseId to its detailed data including progress
type CourseProgressData = {
    [courseId: string]: typeof courseDataMap[string];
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
                progressData[course.id] = savedProgress ? JSON.parse(savedProgress) : courseDataMap[courseIdSlug];
            } else {
                 progressData[course.id] = courseDataMap[courseIdSlug];
            }
        });
        
        setCourseProgress(courseProgress);
    }, []);

    const studentCourses: Course[] = mockCourses;

  return (
    <div className="container mx-auto p-4 md:p-6">
      <PageHeader
        title="Mata Pelajaran"
        description="Semangat Belajar!"
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {studentCourses.length > 0 ? (
            studentCourses.map((course, index) => {
            const courseIdSlug = course.name.toLowerCase().replace(/\s+/g, '-');
            const progressValue = courseProgress[course.id] ? calculateProgress(courseProgress[course.id]) : 0;
            const progressDisplay = Math.round(progressValue);
            const classroom = mockClassrooms.find(c => c.courseName === course.name);
            const lecturerName = classroom ? classroom.lecturerName : "N/A";

            return (
                <Card key={course.id} className="flex flex-col overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <div className="relative h-48 bg-gray-200">
                        <Image
                        src={`https://picsum.photos/seed/course-${index + 5}/600/400`}
                        alt={`Gambar header untuk ${course.name}`}
                        fill
                        className="object-cover"
                        data-ai-hint="online course learning"
                        />
                    </div>
                    <CardHeader className="p-4">
                        <CardTitle className="text-base font-bold leading-snug">
                            <Link href={`/dashboard/student/subjects/${courseIdSlug}`} className="hover:text-primary transition-colors">
                                {course.name}
                            </Link>
                        </CardTitle>
                        <CardDescription>{lecturerName}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 flex-grow">
                        <div className="flex justify-between items-center text-sm mb-1">
                            <span className="text-muted-foreground">Progress</span>
                            <span className="font-medium">{progressDisplay}%</span>
                        </div>
                        <Progress value={progressValue} aria-label={`${course.name} progress`} />
                    </CardContent>
                    <CardFooter className="bg-muted/50 p-4 flex justify-between items-center">
                        <Button variant="ghost" className="text-muted-foreground">Overview</Button>
                        <Button asChild>
                            <Link href={`/dashboard/student/subjects/${courseIdSlug}`}>Lanjut Belajar</Link>
                        </Button>
                    </CardFooter>
                </Card>
            );
            })
        ) : (
            <div className="col-span-full text-center py-12 text-muted-foreground">
                <p>Tidak ada mata pelajaran yang tersedia saat ini.</p>
            </div>
        )}
      </div>
    </div>
  );
}
