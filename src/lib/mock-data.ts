import type { Student, Course, NavItem, Grade, Attendance, ScheduleItem, Notification } from './types';
import { LayoutDashboard, Users, BookOpen, ClipboardCheck, GraduationCap, Presentation, BrainCircuit, Calendar, Wallet } from 'lucide-react';

export const adminNavItems: NavItem[] = [
  { href: '/dashboard/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/admin/students', label: 'Siswa', icon: Users },
  { href: '/dashboard/admin/courses', label: 'Mata Pelajaran', icon: BookOpen },
  { href: '/dashboard/admin/reports', label: 'Laporan', icon: ClipboardCheck },
];

export const studentNavItems: NavItem[] = [
  { href: '/dashboard/student', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/student/schedule', label: 'Jadwal', icon: Calendar },
  { href: '/dashboard/student/grades', label: 'Nilai', icon: ClipboardCheck },
  { href: '/dashboard/student/courses', label: 'Mata Pelajaran', icon: BookOpen },
];

export const lecturerNavItems: NavItem[] = [
  { href: '/dashboard/lecturer', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/lecturer/my-courses', label: 'Mata Pelajaran Saya', icon: Presentation },
  { href: '/dashboard/lecturer/grades', label: 'Nilai', icon: ClipboardCheck },
  { href: '/dashboard/lecturer/attendance', label: 'Absensi', icon: Users },
  { href: '/dashboard/lecturer/ai-suggestions', label: 'Saran AI', icon: BrainCircuit },
];

export const mockStudents: Student[] = [
  { id: 'S001', name: 'Ahmad Budi', email: 'ahmad.b@example.com', class: 'XI TKJ 1', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S002', name: 'Siti Aminah', email: 'siti.a@example.com', class: 'XI TKJ 2', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S003', name: 'Cahyo Dewo', email: 'cahyo.d@example.com', class: 'XI TKJ 3', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S004', name: 'Dian Lestari', email: 'dian.l@example.com', class: 'XI TKJ 1', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S005', name: 'Eko Santoso', email: 'eko.s@example.com', class: 'XI TKJ 2', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S006', name: 'Fitriani Indah', email: 'fitriani.i@example.com', class: 'XI TKJ 3', enrollmentDate: '2022-07-15', status: 'Active' },
];

export const mockCourses: Course[] = [
    { id: 'C001', name: 'Dasar Dasar Pemrograman', code: 'INF101', credits: 3 },
    { id: 'C002', name: 'Jaringan Komputer', code: 'INF102', credits: 4 },
    { id: 'C003', name: 'Sistem Operasi', code: 'INF201', credits: 4 },
    { id: 'C004', name: 'Keamanan Jaringan', code: 'INF202', credits: 3 },
];

export const mockGrades: Grade[] = [
    { courseName: 'Dasar Dasar Pemrograman', courseCode: 'INF101', grade: 'A', semester: 'Ganjil 2023' },
    { courseName: 'Jaringan Komputer', courseCode: 'INF102', grade: 'B+', semester: 'Ganjil 2023' },
    { courseName: 'Sistem Operasi', courseCode: 'INF201', grade: 'A-', semester: 'Ganjil 2023' },
    { courseName: 'Keamanan Jaringan', courseCode: 'INF202', grade: 'B', semester: 'Ganjil 2023' },
];

export const mockAttendance: Attendance[] = [
    { courseName: 'Dasar Dasar Pemrograman', totalClasses: 30, attendedClasses: 28 },
    { courseName: 'Jaringan Komputer', totalClasses: 30, attendedClasses: 29 },
    { courseName: 'Sistem Operasi', totalClasses: 28, attendedClasses: 28 },
    { courseName: 'Keamanan Jaringan', totalClasses: 28, attendedClasses: 25 },
];

export const mockSchedule: ScheduleItem[] = [
    { time: '07:00 - 08:30', courseName: 'Jaringan Komputer', courseCode: 'INF102', location: 'Lab TKJ 1' },
    { time: '08:30 - 10:00', courseName: 'Dasar Dasar Pemrograman', courseCode: 'INF101', location: 'Lab RPL 2' },
    { time: '10:30 - 12:00', courseName: 'Sistem Operasi', courseCode: 'INF201', location: 'Lab TKJ 2' },
];

export const mockNotifications: Notification[] = [
    { id: 'N001', title: 'Pengingat Tugas', description: 'Tugas Jaringan Komputer akan jatuh tempo besok.', timestamp: '2 hari lalu', read: false },
    { id: 'N002', title: 'Jadwal Ujian Tengah Semester', description: 'Jadwal UTS telah dipublikasikan. Cek portal Anda.', timestamp: '4 hari lalu', read: false },
    { id: 'N003', title: 'Buku Perpustakaan', description: 'Anda memiliki 1 buku yang harus dikembalikan besok.', timestamp: '1 minggu lalu', read: true },
];
