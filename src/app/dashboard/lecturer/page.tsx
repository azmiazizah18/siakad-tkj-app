import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockCourses, mockStudents } from "@/lib/mock-data";
import { BookOpen, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from 'next/link';
import { Button } from "@/components/ui/button";

export default function LecturerDashboardPage() {
  return (
    <div className="container mx-auto py-4">
      <PageHeader title="Lecturer Dashboard" description="Welcome, Dr. Amelia! Manage your courses and students." />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>My Courses</CardTitle>
            <BookOpen className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockCourses.map((course) => (
                <div key={course.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <h3 className="font-semibold">{course.name} <span className="text-sm text-muted-foreground font-normal">({course.code})</span></h3>
                    <p className="text-sm text-muted-foreground">{mockStudents.filter(s => s.major === 'Computer Science').length} Students</p>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href="#">Manage</Link>
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Activity</CardTitle>
            <Activity className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                <div>
                  <p className="text-sm font-medium">New assignment submitted for CS101.</p>
                  <p className="text-xs text-muted-foreground">by {mockStudents[0].name} - 1 hour ago</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-accent mt-2" />
                <div>
                  <p className="text-sm font-medium">Question asked in BUS305 forum.</p>
                  <p className="text-xs text-muted-foreground">by {mockStudents[1].name} - 3 hours ago</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                <div>
                  <p className="text-sm font-medium">Grades for MATH101 mid-term are due.</p>
                  <p className="text-xs text-muted-foreground">System Reminder - 2 days ago</p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
