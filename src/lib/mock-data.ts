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
  { id: '0095254675', name: 'AHMAD DUDAYEV RAMONOV', email: 'ahmad@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0082580080', name: 'ALIKA NURUS SAADAH', email: 'alika@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0093544527', name: 'AZKA ISLAMY SYAHDIKA', email: 'azka@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0081436967', name: 'BILQIS BAHIRAH', email: 'bilqis@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0099899531', name: 'CEMPAKA KIRANA', email: 'cempaka@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0083327883', name: 'DEVINA AYUNINGTYAS', email: 'devina@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0088772695', name: 'DISTY ANJHANI', email: 'disty@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0095239991', name: 'EGI MAESAROH', email: 'egi@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0085198524', name: 'GHIFKA PRADIANTY SAID', email: 'ghifka@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0098871751', name: 'HAIKAL MULIAWAN', email: 'haikal@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0097936620', name: 'ISMI JAELANI', email: 'ismi@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0096473133', name: 'JUAN AHMAD THEODORIC', email: 'juan@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0097660240', name: 'LUTFIATUL MAULIDA', email: 'lutfiatul@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0094395875', name: 'MARIO RIZKIA NUGRAHA', email: 'mario@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '3089800473', name: 'MIFTAHUL HUDA', email: 'miftahul@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '3086852412', name: 'MUHAMMAD FARHAN DZULFIKAR', email: 'muhammad@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '3082628646', name: 'MUHAMMAD INTIZAR RAMADHAN SYAHID', email: 'muhammad@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0099809248', name: 'MYISHA ZAHRA PUTRI AISY HAKIM', email: 'myisha@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '3087178767', name: 'NAJLA AZKA PUTRI RAMADHANI', email: 'najla@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0084884102', name: 'NANDA DELIA PUTRI', email: 'nanda@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0099443015', name: 'RAFA RAMADHAN SURYA', email: 'rafa@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0083706155', name: 'RAMADHAN ARBI', email: 'ramadhan@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0088061746', name: 'RATU TASYA KUSUMA', email: 'ratu@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0094853770', name: 'RAVIKA ZULIANA', email: 'ravika@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0096503514', name: 'REZKY ADITYA', email: 'rezky@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0088895897', name: 'RIANG FAJAR FADHILAH', email: 'riang@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0093818716', name: 'RIFKA AZUMAR', email: 'rifka@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0094453402', name: 'SALWA HUMAIROH AFRIANI', email: 'salwa@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0093023417', name: 'SASKI RINJANI', email: 'saski@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0083492664', name: 'SEPTIAN RADITYA RACHMAN', email: 'septian@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0088050433', name: 'SITI KAELANI SALIMATUSSA\'A\'DAH', email: 'siti@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0088395428', name: 'SITI NURUL LAVZIAH', email: 'siti@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0086023492', name: 'SUCI RAHMAWATI', email: 'suci@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0095446152', name: 'TIARA CHINTYA FEBRIANA', email: 'tiara@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0089767559', name: 'VIO ALENTA PERDANA', email: 'vio@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: '0093412060', name: 'ZUFAR JIYADI', email: 'zufar@gmail.com', class: 'X TKJ 1', enrollmentDate: '2025-07-14', status: 'Active' },
  { id: 'S001', name: 'Ahmad Budi', email: 'ahmad.b@gmail.com', class: 'XI TKJ', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S002', name: 'Siti Aminah', email: 'siti.a@gmail.com', class: 'XI TKJ', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S003', name: 'Cahyo Dewo', email: 'cahyo.d@gmail.com', class: 'XI TKJ', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S004', name: 'Dian Lestari', email: 'dian.l@gmail.com', class: 'XI TKJ', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S005', name: 'Eko Santoso', email: 'eko.s@gmail.com', class: 'XI TKJ', enrollmentDate: '2022-07-15', status: 'Active' },
  { id: 'S006', name: 'Fitriani Indah', email: 'fitriani.i@gmail.com', class: 'XI TKJ', enrollmentDate: '2022-07-15', status: 'Active' }
];

export const mockLecturers: Lecturer[] = [
    { id: 'L001', name: 'Dr. Retno Wulandari', email: 'retno.w@gmail.com', subject: 'Dasar Dasar Pemrograman', hireDate: '2020-01-10', status: 'Active' },
    { id: 'L002', name: 'Prof. Bambang Subroto', email: 'bambang.s@gmail.com', subject: 'Jaringan Komputer', hireDate: '2018-05-22', status: 'Active' },
    { id: 'L003', name: 'Dr. Indah Permata', email: 'indah.p@gmail.com', subject: 'Keamanan Jaringan', hireDate: '2021-08-01', status: 'Active' },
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
