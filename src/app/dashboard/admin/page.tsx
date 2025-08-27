import { PageHeader } from "@/components/page-header";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Users, GraduationCap, BookOpen, Wallet } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

const chartData = [
  { month: "Jan", students: 186 },
  { month: "Feb", students: 305 },
  { month: "Mar", students: 237 },
  { month: "Apr", students: 273 },
  { month: "May", students: 209 },
  { month: "Jun", students: 214 },
];

const chartConfig = {
  students: {
    label: "New Students",
    color: "hsl(var(--primary))",
  },
};


export default function AdminDashboardPage() {
  return (
    <div className="container mx-auto py-4">
      <PageHeader title="Admin Dashboard" description="Overview of school statistics and activities." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Students" value="1,254" icon={Users} description="+20.1% from last month" />
        <StatsCard title="Total Lecturers" value="76" icon={GraduationCap} description="+18% from last month" />
        <StatsCard title="Courses Offered" value="48" icon={BookOpen} description="+5 since last semester" />
        <StatsCard title="Revenue" value="Rp 1.2B" icon={Wallet} description="Current fiscal year" />
      </div>
      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>New Student Enrollment</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={chartData}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    stroke="hsl(var(--muted-foreground))"
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))"/>
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="students" fill="hsl(var(--primary))" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
