

"use client"

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, FileText, CheckCircle, Search, ChevronDown, Download, ZoomIn, ZoomOut, ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useState, useEffect, useMemo } from 'react';
import { cn } from '@/lib/utils';
import React from 'react';
import { courseDataMap, mockCourses, fallbackCourseData } from '@/lib/mock-data';


type CourseItem = typeof fallbackCourseData.sessions[0]['items'][0];

// Helper to get course name from slug
const getCourseNameFromSlug = (slug: string) => {
    const course = mockCourses.find(c => c.name.toLowerCase().replace(/\s+/g, '-') === slug);
    return course ? course.name : "Mata Pelajaran Tidak Ditemukan";
};


export default function SubjectDetailPage() {
    const params = useParams();
    const subjectId = params.subjectId as string;
    
    // This state will be properly initialized in useEffect
    const [courseData, setCourseData] = useState({ ...fallbackCourseData, title: "" });
    const [isLoading, setIsLoading] = useState(true);

    const [selectedItem, setSelectedItem] = useState<CourseItem | null>(null);
    const [searchTerm, setSearchTerm] = useState('');


    useEffect(() => {
        // This code runs only on the client, after the initial render
        const savedProgress = localStorage.getItem(`course-progress-${subjectId}`);
        const baseCourseData = courseDataMap[subjectId] || { ...fallbackCourseData, title: getCourseNameFromSlug(subjectId) };
        
        let initialData;
        if (savedProgress) {
            initialData = JSON.parse(savedProgress);
        } else {
            // If no saved data, create a fresh copy with the correct title
            initialData = baseCourseData;
        }

        setCourseData(initialData);
        
        if (initialData.sessions[0]?.items[0]) {
            setSelectedItem(initialData.sessions[0].items[0]);
        }
        setIsLoading(false);

    }, [subjectId]);


    useEffect(() => {
        // Save progress to localStorage whenever it changes, but only after initial load
        if (!isLoading) {
            localStorage.setItem(`course-progress-${subjectId}`, JSON.stringify(courseData));
        }
    }, [courseData, subjectId, isLoading]);


    const filteredSessions = useMemo(() => {
        if (!searchTerm) {
            return courseData.sessions;
        }
        return courseData.sessions.map(session => {
            const filteredItems = session.items.filter(item =>
                item.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
            return { ...session, items: filteredItems };
        }).filter(session => session.items.length > 0);
    }, [courseData.sessions, searchTerm]);
    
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
        // Only mark as complete if it's not already completed.
        // This prevents un-completing it just by clicking.
        if (!item.completed) {
            handleCompletion(item.id, true);
        }
    };

    const handleNext = () => {
        if (!selectedItem) return;
        const currentIndex = allItems.findIndex(item => item.id === selectedItem.id);
        if (currentIndex < allItems.length - 1) {
            const nextItem = allItems[currentIndex + 1];
            selectAndComplete(nextItem);
        }
    };
    
    const handlePrevious = () => {
        if (!selectedItem) return;
        const currentIndex = allItems.findIndex(item => item.id === selectedItem.id);
        if (currentIndex > 0) {
            const prevItem = allItems[currentIndex - 1];
            setSelectedItem(prevItem); // Don't auto-complete when going back
        }
    };

    const toggleCurrentItemCompletion = () => {
        if (selectedItem) {
            handleCompletion(selectedItem.id, !selectedItem.completed);
        }
    };

    const currentItemIndex = selectedItem ? allItems.findIndex(item => item.id === selectedItem.id) : -1;

    if (isLoading) {
        // You can return a loading skeleton here to avoid hydration issues
        return <div className="flex h-full bg-background"><div className="w-96 flex-shrink-0 border-r flex flex-col"/><div className="flex-1 flex flex-col"/></div>;
    }


    return (
        <div className="flex h-full bg-background">
            {/* Left Sidebar */}
            <aside className="w-96 flex-shrink-0 border-r flex flex-col">
                <div className="p-4 border-b">
                    <Button variant="ghost" asChild className="mb-4 text-primary hover:text-primary">
                        <Link href="/dashboard/student/subjects">
                            <ChevronLeft className="mr-2 h-4 w-4" />
                            Kembali ke Mata Pelajaran
                        </Link>
                    </Button>
                    <h1 className="text-xl font-bold">{courseData.title}</h1>
                    <div className="mt-2">
                        <Progress value={overallProgress} />
                        <span className="text-sm text-muted-foreground mt-1 block">{Math.round(overallProgress)}% selesai</span>
                    </div>
                </div>

                <div className="p-4 border-b">
                     <div className="relative">
                        <Input 
                            placeholder="Cari..." 
                            className="pl-8"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                         />
                        <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <Accordion type="single" collapsible defaultValue="session-0" className="w-full">
                        {filteredSessions.map((session, sessionIndex) => {
                             const completedInSession = session.items.filter(i => i.completed).length;
                             const totalInSession = session.items.length;
                             const isSessionComplete = completedInSession === totalInSession && totalInSession > 0;
                            return (
                                <AccordionItem value={`session-${sessionIndex}`} key={session.title}>
                                    <AccordionTrigger className="p-4 hover:no-underline">
                                        <div className="flex items-center gap-3">
                                            <CheckCircle className={cn("h-6 w-6 transition-colors", isSessionComplete ? "text-primary" : "text-muted-foreground/20")} />
                                            <span className="font-bold text-base">{session.title}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm text-muted-foreground">{completedInSession}/{totalInSession}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="pl-6">
                                        <ul className="relative space-y-1">
                                             {/* Vertical line */}
                                            <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-border" />
                                            {session.items.map((item) => (
                                                <li key={item.id} onClick={() => selectAndComplete(item)} className="cursor-pointer">
                                                    <div className={cn("flex items-start gap-3 p-2 rounded-md relative", selectedItem?.id === item.id ? "bg-muted font-semibold" : "hover:bg-muted/50")}>
                                                        <div className="z-10 bg-background">
                                                            <CheckCircle className={cn("h-6 w-6 transition-colors", item.completed ? "text-primary" : "text-muted-foreground/20")} />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm leading-tight">{item.title}</p>
                                                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                                                                <FileText className="h-3.5 w-3.5" />
                                                                <span>{item.type}</span>
                                                            </div>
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
                 {selectedItem && (
                    <>
                        <div className="border-b bg-card">
                            <div className="container mx-auto px-4">
                                <div className="flex items-center justify-between h-16">
                                    <h2 className="text-lg font-semibold">{selectedItem.title}</h2>
                                    <div className="flex items-center gap-2">
                                        <Button variant="ghost" size="icon"><ZoomIn className="h-5 w-5" /></Button>
                                        <Button variant="ghost" size="icon"><ZoomOut className="h-5 w-5" /></Button>
                                        <Button variant="ghost" size="icon"><Download className="h-5 w-5" /></Button>
                                        <Separator orientation="vertical" className="h-6 mx-2" />
                                        <Button variant="ghost" size="icon" onClick={handlePrevious} disabled={currentItemIndex <= 0}><ArrowLeft className="h-5 w-5" /></Button>
                                        <span>{currentItemIndex + 1} dari {totalItemsCount}</span>
                                        <Button variant="ghost" size="icon" onClick={handleNext} disabled={currentItemIndex >= totalItemsCount - 1}><ArrowRight className="h-5 w-5" /></Button>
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
                                                <Button size="lg" onClick={() => selectAndComplete(selectedItem)}>Hadir</Button>
                                            </div>
                                        </div>
                                   ) : (
                                        <div className="w-full h-full bg-black rounded-lg flex items-center justify-center">
                                            <p className="text-white">Tipe konten tidak didukung.</p>
                                        </div>
                                   )}
                                </CardContent>
                            </Card>
                        </div>
                         <div className="p-4 border-t bg-card flex justify-end items-center gap-2">
                            <Button variant="outline" onClick={toggleCurrentItemCompletion}>
                                {selectedItem.completed ? "TANDAI BELUM SELESAI" : "TANDAI SEBAGAI SELESAI"}
                            </Button>
                            <Button onClick={handleNext} disabled={currentItemIndex >= totalItemsCount - 1}>
                                LANJUTKAN <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    </>
                )}

                {!selectedItem && (
                    <div className="flex-1 flex items-center justify-center bg-muted/20">
                        <div className="text-center">
                            <p className="text-muted-foreground">Pilih item dari sidebar untuk memulai.</p>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
