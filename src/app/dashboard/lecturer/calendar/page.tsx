
"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { mockSchedule, mockClassrooms } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { users } from "@/lib/users";
import type { User } from "@/lib/types";


// Setup the localizer by providing the moment Object
// to the correct localizer.
const localizer = momentLocalizer(moment);

interface CalendarEvent {
  title: string;
  start: Date;
  end: Date;
  allDay?: boolean;
  resource?: any;
}

const parseTime = (timeStr: string, date: Date): Date => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  const newDate = new Date(date);
  newDate.setHours(hours, minutes, 0, 0);
  return newDate;
};

function getCurrentUser(): User | null {
  if (typeof window === 'undefined') return null;
  const userEmail = localStorage.getItem('loggedInUser');
  if (!userEmail) return null;
  return users.find(u => u.email === userEmail) || null;
}

export default function CalendarPage() {
    const [events, setEvents] = useState<CalendarEvent[]>([]);
    const [isMounted, setIsMounted] = useState(false);
    const [currentUser, setCurrentUser] = useState<User | null>(null);

    useEffect(() => {
        const user = getCurrentUser();
        setCurrentUser(user);
        setIsMounted(true);

        if (user) {
            const lecturerClasses = mockClassrooms.filter(c => c.lecturerName === user.name);
            const lecturerClassNames = lecturerClasses.map(c => c.className);
            
            // Assuming mockSchedule has a 'class' property to filter by
            // Let's create a more comprehensive schedule for demonstration
            const allSchedules = [
                { ...mockSchedule[0], class: "XI TKJ 2", courseName: "Jaringan Komputer", courseCode: 'INF102' },
                { ...mockSchedule[1], class: "XI TKJ 1", courseName: "Dasar Dasar Pemrograman", courseCode: 'INF101' },
                { time: '13:00 - 14:30', courseName: 'Keamanan Jaringan', courseCode: 'INF202', location: 'Lab TKJ 1', class: 'XII TKJ 1' },
                { time: '10:00 - 11:30', courseName: 'Administrasi Sistem Jaringan', courseCode: 'INF301', location: 'Lab TKJ 2', class: 'XII TKJ 2' },
                 { time: '07:00 - 08:30', courseName: 'Sistem Komputer', courseCode: 'INF103', location: 'Lab TKJ 3', class: 'X TKJ 1' },
                { time: '08:30 - 10:00', courseName: 'Produk Kreatif dan Kewirausahaan', courseCode: 'PKK', location: 'Ruang Teori 1', class: 'X TKJ 2' },
            ];
            
            const today = new Date();
            const lecturerSchedule = allSchedules.filter(item => {
                 const scheduleClass = mockClassrooms.find(c => c.courseName === item.courseName);
                 return scheduleClass?.lecturerName === user.name;
            });


            const calendarEvents = lecturerSchedule.map(item => {
                const [startTimeStr, endTimeStr] = item.time.split(' - ');
                const startDate = parseTime(startTimeStr, today);
                const endDate = parseTime(endTimeStr, today);
                
                return {
                    title: `${item.courseName} (${item.class}) - ${item.location}`,
                    start: startDate,
                    end: endDate,
                };
            });

            setEvents(calendarEvents);
        }
    }, []);

    if (!isMounted) {
        // You can return a loader here if you want
        return null;
    }

  return (
    <div className="container mx-auto py-4">
        <PageHeader 
            title="Tampilan Kalender Jadwal"
            description="Tampilan visual dari jadwal mengajar Anda."
        />
        <Card>
            <CardContent className="p-4">
                <div className="h-[70vh]">
                     <Calendar
                        localizer={localizer}
                        events={events}
                        startAccessor="start"
                        endAccessor="end"
                        defaultView="week"
                        views={['week', 'day', 'agenda']}
                        style={{ height: '100%' }}
                     />
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
