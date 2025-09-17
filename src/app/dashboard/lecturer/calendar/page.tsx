
"use client";

import { useState, useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { mockSchedule } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";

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


export default function CalendarPage() {
    const [events, setEvents] = useState<CalendarEvent[]>([]);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const today = new Date();
        const lecturerSchedule = [
            { ...mockSchedule[0], class: "XI TKJ 2" },
            { ...mockSchedule[1], class: "XI TKJ 1" },
            { time: '13:00 - 14:30', courseName: 'Keamanan Jaringan', courseCode: 'INF202', location: 'Lab TKJ 1', class: 'XI TKJ 1' },
        ];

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
