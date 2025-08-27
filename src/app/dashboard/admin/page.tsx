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
  { month: "Jul", students: 15 },
  { month: "Aug", students: 25 },
  { month: "Sep", students: 40 },
  { month: "Oct", students: 35 },
  { month: "Nov", students: 50 },
  { month: "Dec", students: 45 },
];

const chartConfig = {
  students: {
    label: "Siswa Baru",
    color: "hsl(var(--primary))",
  },
};


export default function AdminDashboardPage() {
  return (
    <div className="container mx-auto py-4">
      <PageHeader title="Dashboard Admin" description="Ringkasan statistik dan aktivitas sekolah." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Siswa" value="120" icon={Users} description="+5% dari bulan lalu" />
        <StatsCard title="Total Guru" value="15" icon={GraduationCap} description="+2 dari tahun lalu" />
        <StatsCard title="Mata Pelajaran" value="4" icon={BookOpen} description="Informatika" />
        <StatsCard title="Kelas" value="3" icon={Wallet} description="XI TKJ 1, XI TKJ 2, XI TKJ 3" />
      </div>
      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Pendaftaran Siswa Baru</CardTitle>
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
