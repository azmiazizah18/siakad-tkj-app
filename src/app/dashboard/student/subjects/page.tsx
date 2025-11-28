

"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { mockCourses, courseDataMap } from "@/lib/mock-data";
import Image from 'next/image';
import Link from "next/link";
import type { Course } from "@/lib/types";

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
        
        setCourseProgress(progressData);
    }, []);

    const studentCourses: Course[] = [];

  return (
    <div className="container mx-auto p-4 md:p-6">
      <PageHeader
        title="Mata Pelajaran Saya"
        description=""
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {studentCourses.length > 0 ? (
            studentCourses.map((course, index) => {
            const courseIdSlug = course.name.toLowerCase().replace(/\s+/g, '-');
            const progressValue = courseProgress[course.id] ? calculateProgress(courseProgress[course.id]) : 0;
            const progressDisplay = Math.round(progressValue);

            return (
                <Card key={course.id} className="flex flex-col overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <div className="relative h-40">
                        <Image
                        src={`https://picsum.photos/seed/course-${index + 1}/600/400`}
                        alt={`Gambar header untuk ${course.name}`}
                        fill
                        className="object-cover"
                        data-ai-hint="online course learning"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-0 p-4">
                            <h3 className="text-xl font-bold text-white">
                            {course.name}
                            </h3>
                        </div>
                    </div>
                    <div className="p-4 flex-grow flex flex-col">
                        <div className="flex-grow space-y-2">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground">Progress</span>
                                <span className="font-medium">{progressDisplay}%</span>
                            </div>
                            <Progress value={progressValue} aria-label={`${course.name} progress`} />
                        </div>
                    </div>
                    <CardFooter className="bg-muted/50 p-2 flex justify-end items-center">
                        <Button asChild size="sm">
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
