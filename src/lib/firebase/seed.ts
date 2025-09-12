
import type { Student } from '@/lib/types';

const rawStudentData: { name: string, nisn: string }[] = [
    { name: "AHMAD DUDAYEV RAMONOV", nisn: "0095254675" },
    { name: "ALIKA NURUS SAADAH", nisn: "0082580080" },
    { name: "AZKA ISLAMY SYAHDIKA", nisn: "0093544527" },
    { name: "BILQIS BAHIRAH", nisn: "0081436967" },
    { name: "CEMPAKA KIRANA", nisn: "0099899531" },
    { name: "DEVINA AYUNINGTYAS", nisn: "0083327883" },
    { name: "DISTY ANJHANI", nisn: "0088772695" },
    { name: "EGI MAESAROH", nisn: "0095239991" },
    { name: "GHIFKA PRADIANTY SAID", nisn: "0085198524" },
    { name: "HAIKAL MULIAWAN", nisn: "0098871751" },
    { name: "ISMI JAELANI", nisn: "0097936620" },
    { name: "JUAN AHMAD THEODORIC", nisn: "0096473133" },
    { name: "LUTFIATUL MAULIDA", nisn: "0097660240" },
    { name: "MARIO RIZKIA NUGRAHA", nisn: "0094395875" },
    { name: "MIFTAHUL HUDA", nisn: "3089800473" },
    { name: "MUHAMMAD FARHAN DZULFIKAR", nisn: "3086852412" },
    { name: "MUHAMMAD INTIZAR RAMADHAN SYAHID", nisn: "3082628646" },
    { name: "MYISHA ZAHRA PUTRI AISY HAKIM", nisn: "0099809248" },
    { name: "NAJLA AZKA PUTRI RAMADHANI", nisn: "3087178767" },
    { name: "NANDA DELIA PUTRI", nisn: "0084884102" },
    { name: "RAFA RAMADHAN SURYA", nisn: "0099443015" },
    { name: "RAMADHAN ARBI", nisn: "0083706155" },
    { name: "RATU TASYA KUSUMA", nisn: "0088061746" },
    { name: "RAVIKA ZULIANA", nisn: "0094853770" },
    { name: "REZKY ADITYA", nisn: "0096503514" },
    { name: "RIANG FAJAR FADHILAH", nisn: "0088895897" },
    { name: "RIFKA AZUMAR", nisn: "0093818716" },
    { name: "SALWA HUMAIROH AFRIANI", nisn: "0094453402" },
    { name: "SASKI RINJANI", nisn: "0093023417" },
    { name: "SEPTIAN RADITYA RACHMAN", nisn: "0083492664" },
    { name: "SITI KAELANI SALIMATUSSA'A'DAH", nisn: "0088050433" },
    { name: "SITI NURUL LAVZIAH", nisn: "0088395428" },
    { name: "SUCI RAHMAWATI", nisn: "0086023492" },
    { name: "TIARA CHINTYA FEBRIANA", nisn: "0095446152" },
    { name: "VIO ALENTA PERDANA", nisn: "0089767559" },
    { name: "ZUFAR JIYADI", nisn: "0093412060" }
];

export const studentSeedData: Omit<Student, 'id'>[] = rawStudentData.map(student => {
    const firstName = student.name.split(' ')[0].toLowerCase();
    const email = `${firstName}@gmail.com`;

    // Capitalize each word in the name
    const formattedName = student.name
        .toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    
    return {
        nis: student.nisn,
        name: formattedName,
        email: email,
        class: 'X TKJ 1',
        enrollmentDate: '2025-07-14',
        status: 'Active',
    };
});
