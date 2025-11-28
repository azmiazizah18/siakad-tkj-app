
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
                            <h2 className="text-lg font-semibold">Self Learning Material - Sesi 3</h2>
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
                                    <p className="text-sm text-primary font-semibold">Building a Website using AI</p>
                                    <h2 className="text-3xl font-bold mt-1">Self Learning</h2>
                                </div>
                                <span className="font-bold text-lg">HACKTIV8</span>
                            </div>

                            <p>To reinforce the concepts and tools explored in <strong>Session 3: Building a Website using AI</strong>, we recommend reviewing the following official resources. These links will help you better understand how to use Gemini Canvas and v0.dev effectively, craft precise prompts, and generate clean, production-ready UI components. Exploring these tools independently will give you greater confidence in building modern web interfaces with the help of AI.</p>
                            
                            <ul className="list-none p-0 space-y-2">
                                <li><a href="https://v0.dev/chat/travel-agency-website-dTvCQLV1yD1" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://v0.dev/chat/travel-agency-website-dTvCQLV1yD1</a></li>
                                <li><a href="https://www.androidcentral.com/apps-software/ai/google-made-a-web-app-with-gemini-and-canvas-and-you-can-try-it" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://www.androidcentral.com/apps-software/ai/google-made-a-web-app-with-gemini-and-canvas-and-you-can-try-it</a></li>
                                <li><a href="https://www.linkedin.com/pulse/gemini-canvas-transforming-designs-react-code-rz5lf/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://www.linkedin.com/pulse/gemini-canvas-transforming-designs-react-code-rz5lf/</a></li>
                                <li><a href="https://huggingface.co/blog/proflead/gemini-canvas" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://huggingface.co/blog/proflead/gemini-canvas</a></li>
                            </ul>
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
