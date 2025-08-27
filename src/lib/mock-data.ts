import type { Student, Course, NavItem, Grade, Attendance, ScheduleItem, Notification } from './types';
import { LayoutDashboard, Users, BookOpen, ClipboardCheck, GraduationCap, Presentation, BrainCircuit, Calendar, Wallet } from 'lucide-react';

export const adminNavItems: NavItem[] = [
  { href: '/dashboard/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/admin/students', label: 'Students', icon: Users },
  { href: '#', label: 'Lecturers', icon: GraduationCap },
  { href: '#', label: 'Courses', icon: BookOpen },
  { href: '#', label: 'Payments', icon: Wallet },
  { href: '#', label: 'Reports', icon: ClipboardCheck },
];

export const studentNavItems: NavItem[] = [
  { href: '/dashboard/student', label: 'Dashboard', icon: LayoutDashboard },
  { href: '#', label: 'Schedule', icon: Calendar },
  { href: '#', label: 'Grades', icon: ClipboardCheck },
  { href: '#', label: 'Courses', icon: BookOpen },
  { href: '#', label: 'Payments', icon: Wallet },
];

export const lecturerNavItems: NavItem[] = [
  { href: '/dashboard/lecturer', label: 'Dashboard', icon: LayoutDashboard },
  { href: '#', label: 'My Courses', icon: Presentation },
  { href: '#', label: 'Grades', icon: ClipboardCheck },
  { href: '#', label: 'Attendance', icon: Users },
  { href: '/dashboard/lecturer/ai-suggestions', label: 'AI Suggestions', icon: BrainCircuit },
];

export const mockStudents: Student[] = [
  { id: 'S001', name: 'Budi Hartono', email: 'budi.h@example.com', major: 'Computer Science', enrollmentDate: '2022-08-15', status: 'Active' },
  { id: 'S002', name: 'Citra Kirana', email: 'citra.k@example.com', major: 'Business Administration', enrollmentDate: '2021-08-20', status: 'Active' },
  { id: 'S003', name: 'Dewi Lestari', email: 'dewi.l@example.com', major: 'Communication', enrollmentDate: '2023-01-10', status: 'Active' },
  { id: 'S004', name: 'Eko Prasetyo', email: 'eko.p@example.com', major: 'Mechanical Engineering', enrollmentDate: '2020-08-12', status: 'Graduated' },
  { id: 'S005', name: 'Fitriani Indah', email: 'fitriani.i@example.com', major: 'Psychology', enrollmentDate: '2022-08-15', status: 'Active' },
  { id: 'S006', name: 'Gita Permata', email: 'gita.p@example.com', major: 'Computer Science', enrollmentDate: '2023-08-18', status: 'Active' },
];

export const mockCourses: Course[] = [
    { id: 'C001', name: 'Introduction to Programming', code: 'CS101', credits: 3 },
    { id: 'C002', name: 'Data Structures', code: 'CS201', credits: 4 },
    { id: 'C003', name: 'Calculus I', code: 'MATH101', credits: 4 },
    { id: 'C004', name: 'Digital Marketing', code: 'BUS305', credits: 3 },
];

export const mockGrades: Grade[] = [
    { courseName: 'Introduction to Programming', courseCode: 'CS101', grade: 'A', semester: 'Fall 2023' },
    { courseName: 'Calculus I', courseCode: 'MATH101', grade: 'B+', semester: 'Fall 2023' },
    { courseName: 'English Composition', courseCode: 'ENG101', grade: 'A-', semester: 'Fall 2023' },
    { courseName: 'World History', courseCode: 'HIST101', grade: 'B', semester: 'Fall 2023' },
];

export const mockAttendance: Attendance[] = [
    { courseName: 'Data Structures', totalClasses: 30, attendedClasses: 28 },
    { courseName: 'Algorithms', totalClasses: 30, attendedClasses: 29 },
    { courseName: 'Database Systems', totalClasses: 28, attendedClasses: 28 },
    { courseName: 'Operating Systems', totalClasses: 28, attendedClasses: 25 },
];

export const mockSchedule: ScheduleItem[] = [
    { time: '08:00 - 09:50', courseName: 'Data Structures', courseCode: 'CS201', location: 'Room 301' },
    { time: '10:00 - 11:50', courseName: 'Database Systems', courseCode: 'CS305', location: 'Room 405' },
    { time: '13:00 - 14:50', courseName: 'Linear Algebra', courseCode: 'MATH202', location: 'Room 210' },
];

export const mockNotifications: Notification[] = [
    { id: 'N001', title: 'Fee Payment Reminder', description: 'Your tuition fee for the next semester is due on 2024-08-15.', timestamp: '2 days ago', read: false },
    { id: 'N002', title: 'Mid-term Exam Schedule', description: 'The mid-term exam schedule has been published. Check your portal.', timestamp: '4 days ago', read: false },
    { id: 'N003', title: 'Library Books Due', description: 'You have 2 books due for return tomorrow.', timestamp: '1 week ago', read: true },
];
