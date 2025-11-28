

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
    title: 'Dasar Dasar Pemrograman',
    progress: 43,
    sessions: [
        { 
            title: 'Sesi 1', 
            completed: 0, 
            total: 2,
            items: [
                { title: 'Materi', type: 'Teks', completed: false, href: 'https://online.fliphtml5.com/iognb/erwv/#p=1' },
                { title: 'Absensi', type: 'Interaktif', completed: false },
            ]
        },
        { 
            title: 'Sesi 2: Variabel dan Tipe Data', 
            completed: 1, 
            total: 3,
            items: [
                { title: 'Video: Mengenal Variabel', type: 'Video - 7 menit', completed: true },
                { title: 'Latihan: Deklarasi Variabel', type: 'Interaktif', completed: false },
                { title: 'Bacaan: Tipe Data Primitif', type: 'Teks - 12 menit', completed: false },
            ]
        },
        { 
            title: 'Sesi 3: Operator', 
            completed: 0, 
            total: 2,
            items: [
                { title: 'Video: Operator Aritmatika', type: 'Video - 8 menit', completed: false },
                { title: 'Latihan: Kalkulator Sederhana', type: 'Interaktif', completed: false },
            ]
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
                            <AccordionItem value={`item-${index}`} key={index}>
                                <AccordionTrigger className="px-4">
                                    <div className="flex items-center justify-between w-full">
                                        <div className="flex items-center gap-2">
                                            <CheckCircle className={`h-5 w-5 ${session.completed === session.total ? 'text-green-500' : 'text-muted-foreground'}`} />
                                            <span className="font-semibold text-left">{session.title}</span>
                                        </div>
                                        <span className="text-sm text-muted-foreground ml-2">{session.completed}/{session.total}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <ul className="space-y-2 pl-7">
                                        {session.items.map((item, itemIndex) => {
                                            const content = (
                                                <div className="flex items-center gap-2 cursor-pointer hover:bg-muted/50 p-2 rounded-md w-full">
                                                    <CheckCircle className={`h-4 w-4 flex-shrink-0 ${item.completed ? 'text-green-500' : 'text-muted-foreground'}`} />
                                                    <FileText className="h-4 w-4 text-muted-foreground flex-shrink-0"/>
                                                    <div>
                                                        <p className="text-sm">{item.title}</p>
                                                        <p className="text-xs text-muted-foreground">{item.type}</p>
                                                    </div>
                                                </div>
                                            );
                                            
                                            if (item.href) {
                                                return (
                                                    <li key={itemIndex}>
                                                        <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-foreground no-underline">
                                                            {content}
                                                        </a>
                                                    </li>
                                                );
                                            }

                                            return <li key={itemIndex}>{content}</li>;
                                        })}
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
                            <h2 className="text-lg font-semibold">Video: Apa itu Kode?</h2>
                            <div className="flex items-center gap-2">
                                <Button variant="ghost" size="icon"><ZoomIn className="h-5 w-5" /></Button>
                                <Button variant="ghost" size="icon"><ZoomOut className="h-5 w-5" /></Button>
                                <Button variant="ghost" size="icon"><Download className="h-5 w-5" /></Button>
                                <Separator orientation="vertical" className="h-6 mx-2" />
                                <Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button>
                                <span>1 dari 2</span>
                                <Button variant="ghost" size="icon"><ArrowRight className="h-5 w-5" /></Button>
                                <Separator orientation="vertical" className="h-6 mx-2" />
                                <Button variant="ghost" size="icon"><Expand className="h-5 w-5" /></Button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-6 bg-muted/20">
                    <Card>
                        <CardContent className="p-8 aspect-video">
                            <div className="w-full h-full bg-black rounded-lg flex items-center justify-center">
                                <p className="text-white">Placeholder Video</p>
                            </div>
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
