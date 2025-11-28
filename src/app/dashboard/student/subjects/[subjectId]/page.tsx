
"use client"

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, FileText, CheckCircle, Search, ChevronDown, Download, ZoomIn, ZoomOut, ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';

const courseData = {
    title: 'AI Productivity and AI API Integration for Developers',
    progress: 43,
    sessions: [
        { 
            title: 'Sesi 1', 
            completed: 2, 
            total: 2,
            items: [
                { title: 'Absensi Sesi 1', type: 'PDF - PREREQUISITE', completed: true },
                { title: 'Sesi 1', type: 'PDF - PREREQUISITE', completed: true },
            ]
        },
        { 
            title: 'Sesi 2', 
            completed: 15, 
            total: 15,
            items: []
        },
        { 
            title: 'Sesi 3', 
            completed: 0, 
            total: 12,
            items: []
        },
    ]
};

export default function SubjectDetailPage() {
    const params = useParams();
    const subjectId = params.subjectId as string;

    // In a real app, you would fetch course data based on subjectId
    // For now, we use mock data.
    const courseName = subjectId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    return (
        <div className="flex h-full bg-background">
            {/* Left Sidebar */}
            <aside className="w-80 flex-shrink-0 border-r flex flex-col">
                <div className="p-4 border-b">
                    <Button variant="ghost" asChild className="mb-4">
                        <Link href="/dashboard/student/subjects">
                            <ChevronLeft className="mr-2 h-4 w-4" />
                            Kembali ke Mata Pelajaran
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">{courseData.title}</h1>
                    <div className="flex items-center gap-2 mt-2">
                        <Progress value={courseData.progress} className="w-full" />
                        <span className="text-sm text-muted-foreground">{courseData.progress}%</span>
                    </div>
                </div>
                <div className="p-4">
                    <Select>
                        <SelectTrigger>
                            <SelectValue placeholder="Cari berdasarkan judul..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="sesi-1">Sesi 1</SelectItem>
                            <SelectItem value="sesi-2">Sesi 2</SelectItem>
                            <SelectItem value="sesi-3">Sesi 3</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex-1 overflow-y-auto">
                    <Accordion type="single" collapsible defaultValue="item-0">
                        {courseData.sessions.map((session, index) => (
                            <AccordionItem value={`item-${index}`} key={index} className="px-4">
                                <AccordionTrigger>
                                    <div className="flex items-center justify-between w-full">
                                        <div className="flex items-center gap-2">
                                            <CheckCircle className={`h-5 w-5 ${session.completed === session.total ? 'text-green-500' : 'text-muted-foreground'}`} />
                                            <span className="font-semibold">{session.title}</span>
                                        </div>
                                        <span className="text-sm text-muted-foreground">{session.completed}/{session.total}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <ul className="space-y-2 pl-7">
                                        {session.items.map((item, itemIndex) => (
                                            <li key={itemIndex} className="flex items-center gap-2">
                                                <CheckCircle className={`h-4 w-4 ${item.completed ? 'text-green-500' : 'text-muted-foreground'}`} />
                                                <FileText className="h-4 w-4 text-muted-foreground"/>
                                                <div>
                                                    <p className="text-sm">{item.title}</p>
                                                    <p className="text-xs text-muted-foreground">{item.type}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                <div className="border-b bg-card">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center justify-between h-16">
                            <h2 className="text-lg font-semibold">Self Learning Material - Sesi 1</h2>
                            <div className="flex items-center gap-2">
                                <Button variant="ghost" size="icon"><ZoomIn className="h-5 w-5" /></Button>
                                <Button variant="ghost" size="icon"><ZoomOut className="h-5 w-5" /></Button>
                                <Button variant="ghost" size="icon"><Download className="h-5 w-5" /></Button>
                                <Separator orientation="vertical" className="h-6 mx-2" />
                                <Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button>
                                <span>1 dari 1</span>
                                <Button variant="ghost" size="icon"><ArrowRight className="h-5 w-5" /></Button>
                                <Separator orientation="vertical" className="h-6 mx-2" />
                                <Button variant="ghost" size="icon"><Expand className="h-5 w-5" /></Button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-6 bg-muted/20">
                    <Card>
                        <CardContent className="p-8 prose max-w-none">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <p className="text-sm text-primary font-semibold">AI Productivity and AI API Integration for Developers</p>
                                    <h2 className="text-3xl font-bold mt-1">Sesi 1</h2>
                                </div>
                                <span className="font-bold text-lg">HACKTIV8</span>
                            </div>

                            <h3 className="font-semibold text-xl">Pendahuluan</h3>
                            <p>Selamat datang di Sesi 1 program pelatihan “AI Productivity and AI API Integration for Developers”. Sesi ini akan memperkenalkan Anda pada konsep kecerdasan buatan (AI) dan bagaimana AI dapat digunakan untuk meningkatkan produktivitas dalam pengembangan perangkat lunak.</p>
                            
                            <h3 className="font-semibold text-xl mt-4">Tujuan Pembelajaran</h3>
                            <p>Setelah menyelesaikan sesi ini, Anda diharapkan dapat:</p>
                            <ul className="list-disc pl-5 space-y-1">
                                <li>Menjelaskan konsep dasar kecerdasan buatan dan machine learning.</li>
                                <li>Mengidentifikasi berbagai alat AI yang dapat meningkatkan produktivitas developer.</li>
                                <li>Memahami dasar-dasar prompt engineering untuk berinteraksi dengan model AI.</li>
                                <li>Menjelaskan kasus penggunaan integrasi API untuk AI dalam aplikasi.</li>
                            </ul>

                             <h3 className="font-semibold text-xl mt-4">Agenda Sesi</h3>
                            <ol className="list-decimal pl-5 space-y-1">
                                <li>Perkenalan AI dan Dampaknya pada Pengembangan Perangkat Lunak</li>
                                <li>Pengenalan Alat Bantu AI untuk Developer (misalnya, GitHub Copilot, Tabnine)</li>
                                <li>Dasar-dasar Prompt Engineering</li>
                                <li>Studi Kasus: Pemanfaatan AI dalam Proyek Nyata</li>
                                <li>Pengantar Integrasi API dengan Model AI</li>
                            </ol>
                        </CardContent>
                    </Card>
                </div>
                 <div className="p-4 border-t bg-card flex justify-end">
                    <Button>
                        Pelajaran Selanjutnya <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </main>
        </div>
    );
}

    