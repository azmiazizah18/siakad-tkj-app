import type { Student, Course, NavItem, Grade, Attendance, ScheduleItem, Notification, Lecturer } from './types';
import { LayoutDashboard, Users, BookOpen, ClipboardCheck, GraduationCap, BrainCircuit, Calendar, Award, UserCheck, Settings } from 'lucide-react';

export const adminNavItems: NavItem[] = [
  { href: '/dashboard/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/admin/students', label: 'Siswa', icon: Users },
  { href: '/dashboard/admin/lecturers', label: 'Guru', icon: GraduationCap },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export const studentNavItems: NavItem[] = [
  { href: '/dashboard/student', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/student/schedule', label: 'Jadwal', icon: Calendar },
  { href: '/dashboard/student/grades', label: 'Nilai', icon: ClipboardCheck },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export const lecturerNavItems: NavItem[] = [
  { href: '/dashboard/lecturer', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/lecturer/schedule', label: 'Jadwal', icon: Calendar },
  { href: '/dashboard/lecturer/attendance', label: 'Absensi', icon: UserCheck },
  { href: '/dashboard/lecturer/grading', label: 'Penilaian', icon: Award },
  { href: '/dashboard/lecturer/ai-suggestions', label: 'Saran AI', icon: BrainCircuit },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export const mockStudents: Student[] = [
  { id: 'S001', name: 'Ahmad Budi', email: 'ahmad.b@example.com', class: 'XI TKJ', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S002', name: 'Siti Aminah', email: 'siti.a@example.com', class: 'XI TKJ', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S003', name: 'Cahyo Dewo', email: 'cahyo.d@example.com', class: 'XI TKJ', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S004', name: 'Dian Lestari', email: 'dian.l@example.com', class: 'XI TKJ', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S005', name: 'Eko Santoso', email: 'eko.s@example.com', class: 'XI TKJ', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S006', name: 'Fitriani Indah', email: 'fitriani.i@example.com', class: 'XI TKJ', enrollmentDate: '2022-07-15', status: 'Active' },
];

export const mockLecturers: Lecturer[] = [
    { id: 'L001', name: 'Dr. Retno Wulandari', email: 'retno.w@example.com', subject: 'Dasar Dasar Pemrograman', hireDate: '2020-01-10', status: 'Active' },
    { id: 'L002', name: 'Prof. Bambang Subroto', email: 'bambang.s@example.com', subject: 'Jaringan Komputer', hireDate: '2018-05-22', status: 'Active' },
    { id: 'L003', name: 'Dr. Indah Permata', email: 'indah.p@example.com', subject: 'Keamanan Jaringan', hireDate: '2021-08-01', status: 'Active' },
];

export const mockCourses: Course[] = [
    { id: 'C001', name: 'Dasar Dasar Pemrograman', code: 'INF101', credits: 3 },
    { id: 'C002', name: 'Jaringan Komputer', code: 'INF102', credits: 4 },
    { id: 'C004', name: 'Keamanan Jaringan', code: 'INF202', credits: 3 },
];

export const mockGrades: Grade[] = [
    { courseName: 'Dasar Dasar Pemrograman', courseCode: 'INF101', grade: 'A', semester: 'Ganjil 2023' },
    { courseName: 'Jaringan Komputer', courseCode: 'INF102', grade: 'B+', semester: 'Ganjil 2023' },
    { courseName: 'Keamanan Jaringan', courseCode: 'INF202', grade: 'B', semester: 'Ganjil 2023' },
];

export const mockAttendance: Attendance[] = [
    { courseName: 'Dasar Dasar Pemrograman', totalClasses: 30, attendedClasses: 28 },
    { courseName: 'Jaringan Komputer', totalClasses: 30, attendedClasses: 29 },
    { courseName: 'Keamanan Jaringan', totalClasses: 28, attendedClasses: 25 },
];

export const mockSchedule: ScheduleItem[] = [
    { time: '07:00 - 08:30', courseName: 'Jaringan Komputer', courseCode: 'INF102', location: 'Lab TKJ 2' },
    { time: '08:30 - 10:00', courseName: 'Dasar Dasar Pemrograman', courseCode: 'INF101', location: 'Lab TKJ 1' },
];

export const mockNotifications: Notification[] = [
    { id: 'N001', title: 'Pengingat Tugas', description: 'Tugas Jaringan Komputer akan jatuh tempo besok.', timestamp: '2 hari lalu', read: false },
    { id: 'N002', title: 'Jadwal Ujian Tengah Semester', description: 'Jadwal UTS telah dipublikasikan. Cek portal Anda.', timestamp: '4 hari lalu', read: false },
    { id: 'N003', title: 'Buku Perpustakaan', description: 'Anda memiliki 1 buku yang harus dikembalikan besok.', timestamp: '1 minggu lalu', read: true },
];
