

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
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';


const initialCourseData = {
    title: 'Dasar Dasar Pemrograman',
    sessions: [
        { 
            title: 'Sesi 1', 
            items: [
                { id: 'materi-1', title: 'Materi', type: 'pdf', completed: false, href: 'https://online.fliphtml5.com/iognb/erwv/', contentType: 'iframe' },
                { id: 'absensi-1', title: 'Absensi', type: 'component', completed: false, href: null, contentType: 'component' },
            ]
        },
    ]
};

type CourseItem = typeof initialCourseData.sessions[0]['items'][0];

export default function SubjectDetailPage() {
    const params = useParams();
    const subjectId = params.subjectId as string;
    
    const [courseData, setCourseData] = useState(initialCourseData);
    const [selectedItem, setSelectedItem] = useState(courseData.sessions[0].items[0]);

    useEffect(() => {
        // Mark the first item as completed on initial load
        handleCompletion(courseData.sessions[0].items[0].id, true);
        setSelectedItem(courseData.sessions[0].items[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    
    const allItems = courseData.sessions.flatMap(s => s.items);
    const completedItemsCount = allItems.filter(item => item.completed).length;
    const totalItemsCount = allItems.length;
    const overallProgress = totalItemsCount > 0 ? (completedItemsCount / totalItemsCount) * 100 : 0;

    const handleCompletion = (itemId: string, isCompleted: boolean) => {
        setCourseData(prevData => {
            const newSessions = prevData.sessions.map(session => ({
                ...session,
                items: session.items.map(item => 
                    item.id === itemId ? { ...item, completed: isCompleted } : item
                ),
            }));
            return { ...prevData, sessions: newSessions };
        });
    };
    
    const selectAndComplete = (item: CourseItem) => {
        setSelectedItem(item);
        if (!item.completed) {
            handleCompletion(item.id, true);
        }
    };

    const handleNext = () => {
        const currentSession = courseData.sessions[0];
        const currentIndex = currentSession.items.findIndex(item => item.id === selectedItem.id);
        if (currentIndex < currentSession.items.length - 1) {
            const nextItem = currentSession.items[currentIndex + 1];
            selectAndComplete(nextItem);
        }
    };
    
    const handlePrevious = () => {
        const currentSession = courseData.sessions[0];
        const currentIndex = currentSession.items.findIndex(item => item.id === selectedItem.id);
        if (currentIndex > 0) {
            setSelectedItem(currentSession.items[currentIndex - 1]);
        }
    };

    const toggleCurrentItemCompletion = () => {
        if (selectedItem) {
            handleCompletion(selectedItem.id, !selectedItem.completed);
        }
    };

    const currentItemIndex = allItems.findIndex(item => item.id === selectedItem.id);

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
                        <Progress value={overallProgress} className="w-full" />
                        <span className="text-sm text-muted-foreground">{Math.round(overallProgress)}%</span>
                    </div>
                </div>
                <div className="p-4">
                    <Select>
                        <SelectTrigger>
                            <SelectValue placeholder="Cari berdasarkan judul..." />
                        </SelectTrigger>
                        <SelectContent>
                            {courseData.sessions.map(session =>
                                session.items.map(item => (
                                    <SelectItem key={item.id} value={item.id}>{item.title}</SelectItem>
                                ))
                             )}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex-1 overflow-y-auto">
                    <Accordion type="single" collapsible defaultValue="item-0">
                        {courseData.sessions.map((session, index) => {
                            const completedCount = session.items.filter(i => i.completed).length;
                            const totalCount = session.items.length;
                            const isSessionCompleted = completedCount === totalCount;
                            
                            return (
                                <AccordionItem value={`item-${index}`} key={index}>
                                    <AccordionTrigger className="px-4">
                                        <div className="flex items-center justify-between w-full">
                                            <div className="flex items-center gap-2">
                                                <CheckCircle className={cn("h-5 w-5", isSessionCompleted ? 'text-green-500' : 'text-muted-foreground')} />
                                                <span className="font-semibold text-left">{session.title}</span>
                                            </div>
                                            <span className="text-sm text-muted-foreground ml-2">{completedCount}/{totalCount}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <ul className="space-y-2 pl-7">
                                            {session.items.map((item, itemIndex) => (
                                                <li key={itemIndex} onClick={() => selectAndComplete(item)} className="cursor-pointer">
                                                    <div className={cn("flex items-center gap-2 hover:bg-muted/50 p-2 rounded-md w-full", selectedItem.id === item.id && "bg-muted/50")}>
                                                        <CheckCircle className={cn("h-4 w-4 flex-shrink-0", item.completed ? 'text-green-500' : 'text-muted-foreground')} />
                                                        <FileText className="h-4 w-4 text-muted-foreground flex-shrink-0"/>
                                                        <div>
                                                            <p className="text-sm">{item.title}</p>
                                                            <p className="text-xs text-muted-foreground">{item.type}</p>
                                                        </div>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>
                            )
                        })}
                    </Accordion>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                <div className="border-b bg-card">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center justify-between h-16">
                            <h2 className="text-lg font-semibold">{selectedItem.title}</h2>
                            <div className="flex items-center gap-2">
                                <Button variant="ghost" size="icon"><ZoomIn className="h-5 w-5" /></Button>
                                <Button variant="ghost" size="icon"><ZoomOut className="h-5 w-5" /></Button>
                                <Button variant="ghost" size="icon"><Download className="h-5 w-5" /></Button>
                                <Separator orientation="vertical" className="h-6 mx-2" />
                                <Button variant="ghost" size="icon" onClick={handlePrevious} disabled={currentItemIndex === 0}><ArrowLeft className="h-5 w-5" /></Button>
                                <span>{currentItemIndex + 1} dari {totalItemsCount}</span>
                                <Button variant="ghost" size="icon" onClick={handleNext} disabled={currentItemIndex === totalItemsCount - 1}><ArrowRight className="h-5 w-5" /></Button>
                                <Separator orientation="vertical" className="h-6 mx-2" />
                                <Button variant="ghost" size="icon"><Expand className="h-5 w-5" /></Button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-6 bg-muted/20">
                    <Card>
                        <CardContent className="p-0 aspect-video overflow-hidden rounded-lg">
                           {selectedItem.contentType === 'iframe' && selectedItem.href ? (
                                <iframe src={selectedItem.href} className="w-full h-full border-0" allowFullScreen></iframe>
                            ) : selectedItem.contentType === 'component' ? (
                                <div className="w-full h-full bg-background rounded-lg flex items-center justify-center">
                                    <div className="text-center">
                                        <h3 className="text-2xl font-bold">Catat Kehadiran Anda</h3>
                                        <p className="text-muted-foreground mb-4">Klik tombol di bawah untuk mencatat kehadiran Anda di sesi ini.</p>
                                        <Button size="lg">Hadir</Button>
                                    </div>
                                </div>
                           ) : (
                                <div className="w-full h-full bg-black rounded-lg flex items-center justify-center">
                                    <p className="text-white">Pilih item dari sidebar</p>
                                </div>
                           )}
                        </CardContent>
                    </Card>
                </div>
                 <div className="p-4 border-t bg-card flex justify-end items-center gap-2">
                    <Button variant="outline" onClick={toggleCurrentItemCompletion} disabled={!selectedItem}>
                        {selectedItem?.completed ? "TANDAI BELUM SELESAI" : "TANDAI SEBAGAI SELESAI"}
                    </Button>
                    <Button onClick={handleNext} disabled={currentItemIndex === totalItemsCount - 1}>
                        LANJUTKAN <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </main>
        </div>
    );
}
