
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

const courseImageMap: { [key: string]: { src: string; hint: string } } = {
    'Dasar Dasar Pemrograman': {
        src: 'https://images.unsplash.com/photo-1555066931-4365d1469c9b?q=80&w=2940&auto=format&fit=crop',
        hint: 'coding screen',
    },
    'Jaringan Komputer': {
        src: 'https://images.unsplash.com/photo-1584269655523-a54ab4535787?q=80&w=2866&auto=format&fit=crop',
        hint: 'network servers',
    },
    'Keamanan Jaringan': {
        src: 'https://images.unsplash.com/photo-1550751827-4133d5a3ca49?q=80&w=2940&auto=format&fit=crop',
        hint: 'cyber security',
    },
    'Administrasi Sistem Jaringan': {
        src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2940&auto=format&fit=crop',
        hint: 'laptop administration',
    },
    'Sistem Komputer': {
        src: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=2938&auto=format&fit=crop',
        hint: 'computer hardware',
    },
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
            const imageDetails = courseImageMap[course.name] || { src: `https://picsum.photos/seed/course-fallback-${index}/600/400`, hint: "online course" };

            return (
                <Card key={course.id} className="flex flex-col overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <div className="relative h-48 bg-gray-200">
                        <Image
                        src={imageDetails.src}
                        alt={`Gambar header untuk ${course.name}`}
                        fill
                        className="object-cover"
                        data-ai-hint={imageDetails.hint}
                        />
                    </div>
                    <CardHeader className="p-4">
                        <CardTitle className="text-lg font-bold leading-snug">
                            <Link href={`/dashboard/student/subjects/${courseIdSlug}`} className="hover:text-primary transition-colors">
                                {course.name}
                            </Link>
                        </CardTitle>
                        <CardDescription>{lecturerName}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 flex-grow">
                        <div className="flex justify-between items-center text-sm mb-1">
                            <span className="text-muted-foreground">{progressDisplay}% selesai</span>
                        </div>
                        <Progress value={progressValue} aria-label={`${course.name} progress`} />
                    </CardContent>
                    <CardFooter className="bg-muted/50 p-4 flex justify-end items-center">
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
