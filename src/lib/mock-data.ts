

import type { Student, Course, NavItem, Grade, Attendance, ScheduleItem, Notification, Lecturer, Classroom, Assignment, StudentGrade } from './types';
import { PieChart, Users, BookOpen, ClipboardCheck, GraduationCap, BrainCircuit, Calendar, Award, UserCheck, Settings, School, Archive } from 'lucide-react';

export const adminNavItems: NavItem[] = [
  { href: '/dashboard/admin', label: 'Dashboard', icon: PieChart },
  { href: '/dashboard/admin/students', label: 'Siswa', icon: Users },
  { href: '/dashboard/admin/lecturers', label: 'Guru', icon: GraduationCap },
  { href: '/dashboard/admin/classes', label: 'Kelas', icon: School },
  { href: '/dashboard/admin/schedule', label: 'Jadwal & Kalender', icon: Calendar },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export const studentNavItems: NavItem[] = [
  { href: '/dashboard/student', label: 'Dashboard', icon: PieChart },
  { href: '/dashboard/student/schedule', label: 'Jadwal', icon: Calendar },
  { href: '/dashboard/student/subjects', label: 'Mata Pelajaran', icon: BookOpen },
  { href: '/dashboard/student/grades', label: 'Nilai', icon: ClipboardCheck },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export const lecturerNavItems: NavItem[] = [
  { href: '/dashboard/lecturer', label: 'Dashboard', icon: PieChart },
  { href: '/dashboard/lecturer/schedule', label: 'Jadwal', icon: Calendar },
  { href: '/dashboard/lecturer/attendance', label: 'Absensi', icon: UserCheck },
  { href: '/dashboard/lecturer/grading', label: 'Penilaian', icon: Award },
  { href: '/dashboard/lecturer/ai-suggestions', label: 'Saran AI', icon: BrainCircuit },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
  { href: '#', label: 'Archive', icon: Archive },
];

// This is now just for initial setup reference or fallback, 
// as the main data will be fetched from Firestore.
export const mockStudents: Student[] = [
];


export const mockLecturers: Lecturer[] = [
    { id: 'L001', name: 'Dedi Suandi Setiawan, S.Pd., M.Pd.', email: 'dedi.s@gmail.com', subject: 'Dasar Dasar Pemrograman', hireDate: '2020-01-10', status: 'Active' },
    { id: 'L002', name: 'Ahmad Bustomi Sahrul, S.Pd.', email: 'ahmad.b@gmail.com', subject: 'Jaringan Komputer', hireDate: '2018-05-22', status: 'Active' },
    { id: 'L003', name: 'Ahmad Sanusi, S.Kom., M.Sos.', email: 'ahmad.s@gmail.com', subject: 'Keamanan Jaringan', hireDate: '2021-08-01', status: 'Active' },
    { id: 'L004', name: 'Bimuka Jati Andromeda, S.Pd.', email: 'bimuka.j@gmail.com', subject: 'Administrasi Sistem Jaringan', hireDate: '2019-11-15', status: 'Active' },
    { id: 'L005', name: 'Amo Sisdianto, S.Kom.', email: 'amo.s@gmail.com', subject: 'Sistem Komputer', hireDate: '2022-02-20', status: 'Active' },
    { id: 'L006', name: 'Cecep Rifai, S.Kom., M.M.', email: 'cecep.r@gmail.com', subject: 'Produk Kreatif dan Kewirausahaan', hireDate: '2017-07-17', status: 'Active' },
];

export const mockCourses: Course[] = [
    { id: 'C001', name: 'Dasar Dasar Pemrograman', code: 'INF101', credits: 3 },
    { id: 'C002', name: 'Jaringan Komputer', code: 'INF102', credits: 3 },
    { id: 'C003', name: 'Keamanan Jaringan', code: 'INF202', credits: 3 },
    { id: 'C004', name: 'Administrasi Sistem Jaringan', code: 'INF301', credits: 4 },
    { id: 'C005', name: 'Sistem Komputer', code: 'INF103', credits: 3 },
];

export const mockGrades: Grade[] = [
    { courseName: 'Dasar Dasar Pemrograman', courseCode: 'INF101', grade: 'A', semester: 'X TKJ' },
    { courseName: 'Jaringan Komputer', courseCode: 'INF102', grade: 'B+', semester: 'X TKJ' },
    { courseName: 'Keamanan Jaringan', courseCode: 'INF202', grade: 'B', semester: 'X TKJ' },
    { courseName: 'Administrasi Sistem Jaringan', courseCode: 'INF301', grade: 'A-', semester: 'X TKJ' },
    { courseName: 'Sistem Komputer', courseCode: 'INF103', grade: 'B+', semester: 'X TKJ' },
];

export const mockAttendance: Attendance[] = [
    { courseName: 'Dasar Dasar Pemrograman', totalClasses: 30, attendedClasses: 28 },
    { courseName: 'Jaringan Komputer', totalClasses: 30, attendedClasses: 29 },
    { courseName: 'Keamanan Jaringan', totalClasses: 28, attendedClasses: 25 },
    { courseName: 'Administrasi Sistem Jaringan', totalClasses: 32, attendedClasses: 31 },
    { courseName: 'Sistem Komputer', totalClasses: 28, attendedClasses: 27 },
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

export const mockClassrooms: Classroom[] = [
    {
        id: "CLASS-001",
        className: "XI TKJ 1",
        courseName: "Dasar Dasar Pemrograman",
        lecturerName: "Dedi Suandi Setiawan, S.Pd., M.Pd.",
        studentCount: 36,
        imageUrl: "https://images.unsplash.com/photo-1580894732444-8ec16b5a5135?q=80&w=2940&auto=format&fit=crop",
        imageHint: "coding classroom",
    },
    {
        id: "CLASS-002",
        className: "XI TKJ 2",
        courseName: "Jaringan Komputer",
        lecturerName: "Ahmad Bustomi Sahrul, S.Pd.",
        studentCount: 34,
        imageUrl: "https://images.unsplash.com/photo-1580894732444-8ec16b5a5135?q=80&w=2940&auto=format&fit=crop",
        imageHint: "network server",
    },
    {
        id: "CLASS-003",
        className: "XII TKJ 1",
        courseName: "Keamanan Jaringan",
        lecturerName: "Ahmad Sanusi, S.Kom., M.Sos.",
        studentCount: 35,
        imageUrl: "https://images.unsplash.com/photo-1580894732444-8ec16b5a5135?q=80&w=2940&auto=format&fit=crop",
        imageHint: "cyber security",
    },
    {
        id: "CLASS-004",
        className: "XII TKJ 2",
        courseName: "Administrasi Sistem Jaringan",
        lecturerName: "Bimuka Jati Andromeda, S.Pd.",
        studentCount: 32,
        imageUrl: "https://picsum.photos/seed/class-4/600/400",
        imageHint: "system administration",
    },
    {
        id: "CLASS-005",
        className: "X TKJ 1",
        courseName: "Sistem Komputer",
        lecturerName: "Amo Sisdianto, S.Kom.",
        studentCount: 36,
        imageUrl: "https://picsum.photos/seed/class-5/600/400",
        imageHint: "computer hardware",
    },
    {
        id: "CLASS-006",
        className: "X TKJ 2",
        courseName: "Produk Kreatif dan Kewirausahaan",
        lecturerName: "Cecep Rifai, S.Kom., M.M.",
        studentCount: 36,
        imageUrl: "https://picsum.photos/seed/class-6/600/400",
        imageHint: "entrepreneurship startup",
    }
];

export const mockAssignments: Assignment[] = [
    { id: 'TUGAS-01', title: 'Tugas 1', dueDate: '2024-08-10', maxPoints: 100 },
    { id: 'KUIS-01', title: 'Kuis 1', dueDate: '2024-09-01', maxPoints: 100 },
    { id: 'UTS-01', title: 'Ujian Tengah Semester', dueDate: '2024-09-15', maxPoints: 100 },
    { id: 'UAS-01', title: 'Ujian Akhir Semester', dueDate: '2024-10-20', maxPoints: 100 },
];

// Using a nested object structure for easier lookup: { studentId: { assignmentId: score } }
export const mockStudentGrades: { [studentId: string]: { [assignmentId: string]: number | null } } = {
    '0095254675': { 'TUGAS-01': 90, 'KUIS-01': 85, 'UTS-01': 88, 'UAS-01': 92 },
    '0082580080': { 'TUGAS-01': 82, 'KUIS-01': 80, 'UTS-01': 78, 'UAS-01': 85 },
    '0093544527': { 'TUGAS-01': 95, 'KUIS-01': 90, 'UTS-01': 91, 'UAS-01': 88 },
    '0081436967': { 'TUGAS-01': 78, 'KUIS-01': 82, 'UTS-01': 80, 'UAS-01': 84 },
    '0099899531': { 'TUGAS-01': 88, 'KUIS-01': 85, 'UTS-01': 90, 'UAS-01': 86 },
    '0083327883': { 'TUGAS-01': 92, 'KUIS-01': 88, 'UTS-01': 85, 'UAS-01': 90 },
    '0088772695': { 'TUGAS-01': 85, 'KUIS-01': 87, 'UTS-01': 82, 'UAS-01': 88 },
    '0095239991': { 'TUGAS-01': 91, 'KUIS-01': 89, 'UTS-01': 92, 'UAS-01': 90 },
    '0085198524': { 'TUGAS-01': 83, 'KUIS-01': 85, 'UTS-01': 80, 'UAS-01': 86 },
    '0098871751': { 'TUGAS-01': 89, 'KUIS-01': 92, 'UTS-01': 88, 'UAS-01': 91 },
    '0097936620': { 'TUGAS-01': 79, 'KUIS-01': 81, 'UTS-01': 78, 'UAS-01': 82 },
    '0096473133': { 'TUGAS-01': 94, 'KUIS-01': 90, 'UTS-01': 92, 'UAS-01': 95 },
    '0097660240': { 'TUGAS-01': 86, 'KUIS-01': 84, 'UTS-01': 88, 'UAS-01': 87 },
    '0094395875': { 'TUGAS-01': 90, 'KUIS-01': 91, 'UTS-01': 89, 'UAS-01': 92 },
    '3089800473': { 'TUGAS-01': 81, 'KUIS-01': 79, 'UTS-01': 82, 'UAS-01': 84 },
    '3086852412': { 'TUGAS-01': 92, 'KUIS-01': 93, 'UTS-01': 90, 'UAS-01': 94 },
    '3082628646': { 'TUGAS-01': 87, 'KUIS-01': 88, 'UTS-01': 85, 'UAS-01': 89 },
    '0099809248': { 'TUGAS-01': 93, 'KUIS-01': 91, 'UTS-01': 94, 'UAS-01': 92 },
    '3087178767': { 'TUGAS-01': 84, 'KUIS-01': 86, 'UTS-01': 82, 'UAS-01': 88 },
    '0084884102': { 'TUGAS-01': 88, 'KUIS-01': 85, 'UTS-01': 89, 'UAS-01': 87 },
    '0099443015': { 'TUGAS-01': 91, 'KUIS-01': 90, 'UTS-01': 92, 'UAS-01': 93 },
    '0083706155': { 'TUGAS-01': 80, 'KUIS-01': 82, 'UTS-01': 79, 'UAS-01': 84 },
    '0088061746': { 'TUGAS-01': 95, 'KUIS-01': 94, 'UTS-01': 96, 'UAS-01': 95 },
    '0094853770': { 'TUGAS-01': 87, 'KUIS-01': 89, 'UTS-01': 86, 'UAS-01': 90 },
    '0096503514': { 'TUGAS-01': 89, 'KUIS-01': 88, 'UTS-01': 90, 'UAS-01': 91 },
    '0088895897': { 'TUGAS-01': 82, 'KUIS-01': 84, 'UTS-01': 81, 'UAS-01': 85 },
    '0093818716': { 'TUGAS-01': 90, 'KUIS-01': 92, 'UTS-01': 88, 'UAS-01': 93 },
    '0094453402': { 'TUGAS-01': 86, 'KUIS-01': 85, 'UTS-01': 87, 'UAS-01': 88 },
    '0093023417': { 'TUGAS-01': 92, 'KUIS-01': 90, 'UTS-01': 93, 'UAS-01': 91 },
    '0083492664': { 'TUGAS-01': 88, 'KUIS-01': 89, 'UTS-01': 85, 'UAS-01': 90 },
    '0088050433': { 'TUGAS-01': 91, 'KUIS-01': 92, 'UTS-01': 90, 'UAS-01': 94 },
    '0088395428': { 'TUGAS-01': 85, 'KUIS-01': 86, 'UTS-01': 84, 'UAS-01': 88 },
    '0086023492': { 'TUGAS-01': 90, 'KUIS-01': 88, 'UTS-01': 91, 'UAS-01': 92 },
    '0095446152': { 'TUGAS-01': 89, 'KUIS-01': 91, 'UTS-01': 88, 'UAS-01': 90 },
    '0089767559': { 'TUGAS-01': 93, 'KUIS-01': 92, 'UTS-01': 94, 'UAS-01': 95 },
    '0093412060': { 'TUGAS-01': 87, 'KUIS-01': 85, 'UTS-01': 89, 'UAS-01': 88 }
};

export const fallbackCourseData = {
    title: 'Mata Pelajaran',
    sessions: [
        { 
            title: 'Sesi 1', 
            items: [
                { id: 'materi-1', title: 'Materi', type: 'PDF', completed: false, href: '', contentType: 'iframe' as const },
                { id: 'absensi-1', title: 'Absensi', type: 'LINK', completed: false, href: null, contentType: 'component' as const },
            ]
        },
    ]
};

export const courseDataMap: { [key: string]: typeof fallbackCourseData } = {
    'dasar-dasar-pemrograman': {
        title: 'Dasar Dasar Pemrograman',
        sessions: [
            { 
                title: 'Sesi 1: Pengenalan', 
                items: [
                    { id: 'ddp-materi-1', title: 'Materi Pengenalan', type: 'PDF', completed: false, href: 'https://online.fliphtml5.com/iognb/erwv/#p=1', contentType: 'iframe' as const },
                    { id: 'ddp-absensi-1', title: 'Absensi Sesi 1', type: 'LINK', completed: false, href: null, contentType: 'component' as const },
                ]
            },
        ]
    },
    'jaringan-komputer': {
        title: 'Jaringan Komputer',
        sessions: [
            { 
                title: 'Sesi 1: Jarkom', 
                items: [
                    { id: 'jarkom-materi-1', title: 'Materi Jaringan Dasar', type: 'PDF', completed: false, href: 'https://online.fliphtml5.com/iognb/wffe/', contentType: 'iframe' as const },
                    { id: 'jarkom-absensi-1', title: 'Absensi Sesi 1', type: 'LINK', completed: false, href: null, contentType: 'component' as const },
                ]
            },
        ]
    },
    'keamanan-jaringan': {
        title: 'Keamanan Jaringan',
        sessions: [
            { 
                title: 'Sesi 1: Pengenalan Keamanan', 
                items: [
                    { id: 'kj-materi-1', title: 'Materi Konsep Dasar Keamanan', type: 'PDF', completed: false, href: 'https://online.fliphtml5.com/iognb/yexx/#p=1', contentType: 'iframe' as const },
                    { id: 'kj-absensi-1', title: 'Absensi Sesi 1', type: 'LINK', completed: false, href: null, contentType: 'component' as const },
                ]
            },
        ]
    },
    'administrasi-sistem-jaringan': {
        title: 'Administrasi Sistem Jaringan',
        sessions: [
            { 
                title: 'Sesi 1: Pengenalan ASJ', 
                items: [
                    { id: 'asj-materi-1', title: 'Materi Dasar ASJ', type: 'PDF', completed: false, href: '', contentType: 'iframe' as const },
                    { id: 'asj-absensi-1', title: 'Absensi Sesi 1', type: 'LINK', completed: false, href: null, contentType: 'component' as const },
                ]
            },
        ]
    },
    'sistem-komputer': {
        title: 'Sistem Komputer',
        sessions: [
            { 
                title: 'Sesi 1: Arsitektur Komputer', 
                items: [
                    { id: 'sk-materi-1', title: 'Materi Arsitektur & Organisasi Komputer', type: 'PDF', completed: false, href: 'https://online.fliphtml5.com/iognb/zhfq/#p=1', contentType: 'iframe' as const },
                    { id: 'sk-absensi-1', title: 'Absensi Sesi 1', type: 'LINK', completed: false, href: null, contentType: 'component' as const },
                ]
            },
        ]
    },
};
    

    

    




    

    




    












