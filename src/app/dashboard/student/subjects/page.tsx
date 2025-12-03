
"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { mockCourses, courseDataMap, mockClassrooms } from "@/lib/mock-data";
import Link from "next/link";
import type { Course, User } from "@/lib/types";
import { cn } from "@/lib/utils";
import { users } from "@/lib/users";
import { Skeleton } from "@/components/ui/skeleton";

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

function getCurrentUser(): User | null {
  if (typeof window === 'undefined') return null;
  const userEmail = localStorage.getItem('loggedInUser');
  if (!userEmail) return null;
  return users.find(u => u.email === userEmail) || null;
}

export default function SubjectsPage() {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [userCourses, setUserCourses] = useState<Course[]>([]);
    const [courseProgress, setCourseProgress] = useState<CourseProgressData>({});
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const user = getCurrentUser();
        setCurrentUser(user);

        if (!user) {
            // If no user, default to showing all courses (for student view)
            setUserCourses(mockCourses);
            setIsLoading(false);
            return;
        }

        let relevantCourses: Course[];
        if (user.role === 'lecturer') {
            // If the user is a lecturer, find the classes they teach
            const lecturerClasses = mockClassrooms.filter(c => c.lecturerName === user.name);
            // Get the names of the courses they teach
            const lecturerCourseNames = lecturerClasses.map(c => c.courseName);
            // Filter the main course list to only include those courses
            relevantCourses = mockCourses.filter(course => lecturerCourseNames.includes(course.name));
        } else {
            // For students or any other role, show all available courses
            relevantCourses = mockCourses;
        }
        setUserCourses(relevantCourses);

        // Load progress data from localStorage for the relevant courses
        const progressData: CourseProgressData = {};
        relevantCourses.forEach(course => {
            const courseIdSlug = course.name.toLowerCase().replace(/\s+/g, '-');
            if (typeof window !== 'undefined') {
                const savedProgress = localStorage.getItem(`course-progress-${courseIdSlug}`);
                // Use saved data if it exists, otherwise fall back to the default map
                progressData[course.id] = savedProgress ? JSON.parse(savedProgress) : courseDataMap[courseIdSlug];
            } else {
                 progressData[course.id] = courseDataMap[courseIdSlug];
            }
        });
        
        setCourseProgress(progressData);
        setIsLoading(false);
    }, []);

    const pageTitle = currentUser?.role === 'lecturer' ? "Manajemen Mata Pelajaran" : "Mata Pelajaran";
    const pageDescription = currentUser?.role === 'lecturer' ? "Kelola kelas dan materi yang Anda ajar." : "Semangat Belajar!";

    if (isLoading) {
        return (
            <div className="container mx-auto p-4 md:p-6">
                <PageHeader
                    title={pageTitle}
                    description="Memuat data mata pelajaran..."
                />
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {Array.from({length: 3}).map((_, i) => (
                        <Card key={i}>
                            <CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader>
                            <CardContent><Skeleton className="h-4 w-full" /></CardContent>
                            <CardFooter><Skeleton className="h-10 w-24 ml-auto" /></CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        )
    }

  return (
    <div className="container mx-auto p-4 md:p-6">
      <PageHeader
        title={pageTitle}
        description={pageDescription}
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {userCourses.length > 0 ? (
            userCourses.map((course) => {
            const courseIdSlug = course.name.toLowerCase().replace(/\s+/g, '-');
            const progressValue = courseProgress[course.id] ? calculateProgress(courseProgress[course.id]) : 0;
            const progressDisplay = Math.round(progressValue);
            const classroom = mockClassrooms.find(c => c.courseName === course.name);
            const lecturerName = classroom ? classroom.lecturerName : "N/A";

            return (
                <Card key={course.id} className="flex flex-col overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <CardHeader className="p-6">
                        <CardTitle className="text-lg font-bold leading-snug">
                            <Link href={`/dashboard/student/subjects/${courseIdSlug}`} className="hover:text-primary transition-colors">
                                {course.name}
                            </Link>
                        </CardTitle>
                        <CardDescription>{lecturerName}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 pt-0 flex-grow">
                        <div className="flex justify-between items-center text-sm mb-1">
                            <span className="text-muted-foreground">{progressDisplay}% selesai</span>
                        </div>
                        <Progress value={progressValue} aria-label={`${course.name} progress`} />
                    </CardContent>
                    <CardFooter className="bg-muted/50 p-4 flex justify-end items-center">
                        <Button asChild>
                            <Link href={`/dashboard/student/subjects/${courseIdSlug}`}>
                                {currentUser?.role === 'lecturer' ? 'Kelola Materi' : 'Lanjut Belajar'}
                            </Link>
                        </Button>
                    </CardFooter>
                </Card>
            );
            })
        ) : (
            <div className="col-span-full text-center py-12 text-muted-foreground">
                <p>Tidak ada mata pelajaran yang ditugaskan untuk Anda saat ini.</p>
            </div>
        )}
      </div>
    </div>
  );
}
