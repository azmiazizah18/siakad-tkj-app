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
  { id: '0095254675', name: 'AHMAD DUDAYEV RAMONOV', email: 'ahmaddudayevramonov@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0082580080', name: 'ALIKA NURUS SAADAH', email: 'alikanurussaadah@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0093544527', name: 'AZKA ISLAMY SYAHDIKA', email: 'azkaislamysyahdika@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0081436967', name: 'BILQIS BAHIRAH', email: 'bilqisbahirah@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0099899531', name: 'CEMPAKA KIRANA', email: 'cempakakirana@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0083327883', name: 'DEVINA AYUNINGTYAS', email: 'devinaayuningtyas@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0088772695', name: 'DISTY ANJHANI', email: 'distyanjhani@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0095239991', name: 'EGI MAESAROH', email: 'egimaesaroh@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0085198524', name: 'GHIFKA PRADIANTY SAID', email: 'ghifkapradiantysaid@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0098871751', name: 'HAIKAL MULIAWAN', email: 'haikalmuliawan@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0097936620', name: 'ISMI JAELANI', email: 'ismijaelani@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0096473133', name: 'JUAN AHMAD THEODORIC', email: 'juanahmadtheodoric@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0097660240', name: 'LUTFIATUL MAULIDA', email: 'lutfiatulmaulida@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0094395875', name: 'MARIO RIZKIA NUGRAHA', email: 'mariorizkianugraha@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '3089800473', name: 'MIFTAHUL HUDA', email: 'miftahulhuda@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '3086852412', name: 'MUHAMMAD FARHAN DZULFIKAR', email: 'muhammadfarhandzulfikar@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '3082628646', name: 'MUHAMMAD INTIZAR RAMADHAN SYAHID', email: 'muhammadintizarramadhansyahid@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0099809248', name: 'MYISHA ZAHRA PUTRI AISY HAKIM', email: 'myishazahraputriaisyhakim@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '3087178767', name: 'NAJLA AZKA PUTRI RAMADHANI', email: 'najlaazkaputriramadhani@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0084884102', name: 'NANDA DELIA PUTRI', email: 'nandadeliaputri@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0099443015', name: 'RAFA RAMADHAN SURYA', email: 'rafaramadhansurya@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0083706155', name: 'RAMADHAN ARBI', email: 'ramadhanarbi@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0088061746', name: 'RATU TASYA KUSUMA', email: 'ratutasyakusuma@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0094853770', name: 'RAVIKA ZULIANA', email: 'ravikazuliana@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0096503514', name: 'REZKY ADITYA', email: 'rezkyaditya@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0088895897', name: 'RIANG FAJAR FADHILAH', email: 'riangfajarfadhilah@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0093818716', name: 'RIFKA AZUMAR', email: 'rifkaazumar@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0094453402', name: 'SALWA HUMAIROH AFRIANI', email: 'salwahumairohafriani@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0093023417', name: 'SASKI RINJANI', email: 'saskirinjani@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0083492664', name: 'SEPTIAN RADITYA RACHMAN', email: 'septianradityarachman@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0088050433', name: 'SITI KAELANI SALIMATUSSA\'A\'DAH', email: 'sitikaelanisalimatussa\'a\'dah@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0088395428', name: 'SITI NURUL LAVZIAH', email: 'sitinurullavziah@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0086023492', name: 'SUCI RAHMAWATI', email: 'sucirahmawati@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0095446152', name: 'TIARA CHINTYA FEBRIANA', email: 'tiarachintyafebriana@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0089767559', name: 'VIO ALENTA PERDANA', email: 'vioalentaperdana@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
  { id: '0093412060', name: 'ZUFAR JIYADI', email: 'zufarjiyadi@gmail.com', class: 'X TKJ 1', enrollmentDate: '2023-07-15', status: 'Active' },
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
