
import type { Student, Course, NavItem, Grade, Attendance, ScheduleItem, Notification, Lecturer, Classroom, Assignment, StudentGrade } from './types';
import { LayoutDashboard, Users, BookOpen, ClipboardCheck, GraduationCap, BrainCircuit, Calendar, Award, UserCheck, Settings, School, Archive } from 'lucide-react';

export const adminNavItems: NavItem[] = [
  { href: '/dashboard/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/admin/students', label: 'Siswa', icon: Users },
  { href: '/dashboard/admin/lecturers', label: 'Guru', icon: GraduationCap },
  { href: '/dashboard/admin/classes', label: 'Kelas', icon: School },
  { href: '/dashboard/admin/schedule', label: 'Jadwal & Kalender', icon: Calendar },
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
  { href: '#', label: 'Archive', icon: Archive },
];

// This is now just for initial setup reference or fallback, 
// as the main data will be fetched from Firestore.
export const mockStudents: Student[] = [
    { id: '0095254675', nis: '0095254675', name: 'Ahmad Dudayev Ramonov', email: 'ahmad@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0082580080', nis: '0082580080', name: 'Alika Nurus Saadah', email: 'alika@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0093544527', nis: '0093544527', name: 'Azka Islamy Syahdika', email: 'azka@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0081436967', nis: '0081436967', name: 'Bilqis Bahirah', email: 'bilqis@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0099899531', nis: '0099899531', name: 'Cempaka Kirana', email: 'cempaka@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0083327883', nis: '0083327883', name: 'Devina Ayuningtyas', email: 'devina@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0088772695', nis: '0088772695', name: 'Disty Anjhani', email: 'disty@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0095239991', nis: '0095239991', name: 'Egi Maesaroh', email: 'egi@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0085198524', nis: '0085198524', name: 'Ghifka Pradianty Said', email: 'ghifka@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0098871751', nis: '0098871751', name: 'Haikal Muliawan', email: 'haikal@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0097936620', nis: '0097936620', name: 'Ismi Jaelani', email: 'ismi@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0096473133', nis: '0096473133', name: 'Juan Ahmad Theodoric', email: 'juan@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0097660240', nis: '0097660240', name: 'Lutfiatul Maulida', email: 'lutfiatul@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0094395875', nis: '0094395875', name: 'Mario Rizkia Nugraha', email: 'mario@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '3089800473', nis: '3089800473', name: 'Miftahul Huda', email: 'miftahul@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '3086852412', nis: '3086852412', name: 'Muhammad Farhan Dzulfikar', email: 'muhammadfarhan@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '3082628646', nis: '3082628646', name: 'Muhammad Intizar Ramadhan Syahid', email: 'muhammadintizar@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0099809248', nis: '0099809248', name: 'Myisha Zahra Putri Aisy Hakim', email: 'myisha@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '3087178767', nis: '3087178767', name: 'Najla Azka Putri Ramadhani', email: 'najla@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0084884102', nis: '0084884102', name: 'Nanda Delia Putri', email: 'nanda@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0099443015', nis: '0099443015', name: 'Rafa Ramadhan Surya', email: 'rafa@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0083706155', nis: '0083706155', name: 'Ramadhan Arbi', email: 'ramadhan@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0088061746', nis: '0088061746', name: 'Ratu Tasya Kusuma', email: 'ratu@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0094853770', nis: '0094853770', name: 'Ravika Zuliana', email: 'ravika@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0096503514', nis: '0096503514', name: 'Rezky Aditya', email: 'rezky@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0088895897', nis: '0088895897', name: 'Riang Fajar Fadhilah', email: 'riang@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0093818716', nis: '0093818716', name: 'Rifka Azumar', email: 'rifka@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0094453402', nis: '0094453402', name: 'Salwa Humairoh Afriani', email: 'salwa@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0093023417', nis: '0093023417', name: 'Saski Rinjani', email: 'saski@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0083492664', nis: '0083492664', name: 'Septian Raditya Rachman', email: 'septian@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0088050433', nis: '0088050433', name: 'Siti Kaelani Salimatussa\'a\'dah', email: 'siti.kaelani@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0088395428', nis: '0088395428', name: 'Siti Nurul Lavziah', email: 'siti.nurul@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0086023492', nis: '0086023492', name: 'Suci Rahmawati', email: 'suci@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0095446152', nis: '0095446152', name: 'Tiara Chintya Febriana', email: 'tiara@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0089767559', nis: '0089767559', name: 'Vio Alenta Perdana', email: 'vio@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' },
    { id: '0093412060', nis: '0093412060', name: 'Zufar Jiyadi', email: 'zufar@gmail.com', class: 'XI TKJ 1', enrollmentDate: '2024-07-14', status: 'Active' }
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

export const mockClassrooms: Classroom[] = [
    {
        id: "CLASS-001",
        className: "XI TKJ 1",
        courseName: "Dasar Dasar Pemrograman",
        lecturerName: "Dedi Suandi Setiawan, S.Pd., M.Pd.",
        studentCount: 36,
        imageUrl: "https://picsum.photos/seed/class-1/600/400",
        imageHint: "coding classroom",
    },
    {
        id: "CLASS-002",
        className: "XI TKJ 2",
        courseName: "Jaringan Komputer",
        lecturerName: "Ahmad Bustomi Sahrul, S.Pd.",
        studentCount: 34,
        imageUrl: "https://picsum.photos/seed/class-2/600/400",
        imageHint: "network server",
    },
    {
        id: "CLASS-003",
        className: "XII TKJ 1",
        courseName: "Keamanan Jaringan",
        lecturerName: "Ahmad Sanusi, S.Kom., M.Sos.",
        studentCount: 35,
        imageUrl: "https://picsum.photos/seed/class-3/600/400",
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

    

    

    
