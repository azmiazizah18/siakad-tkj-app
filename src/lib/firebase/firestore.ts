
'use server';
import { db } from './firebase';
import { collection, getDocs, doc, addDoc, updateDoc, deleteDoc, setDoc, writeBatch } from 'firebase/firestore';
import type { Student } from '@/lib/types';

const STUDENTS_COLLECTION = 'students';

// Type for student data coming from Firestore
type FirestoreStudent = Omit<Student, 'enrollmentDate' | 'id'> & {
  enrollmentDate: string; // Keep as string for simplicity with Firestore
  nis: string;
};


export async function getStudents(): Promise<Student[]> {
  try {
    const querySnapshot = await getDocs(collection(db, STUDENTS_COLLECTION));
    const students: Student[] = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data() as FirestoreStudent;
      // Important: We're adding the Firestore document ID to our Student object
      students.push({ id: doc.id, ...data });
    });
    return students;
  } catch (error) {
    console.error("Error fetching students: ", error);
    throw new Error("Failed to fetch students from Firestore.");
  }
}

export async function addStudent(studentData: Omit<Student, 'id'>): Promise<Student> {
  try {
    // Let firestore generate the ID
    const docRef = await addDoc(collection(db, STUDENTS_COLLECTION), studentData);
    // Return the newly created student with its new Firestore ID
    return { id: docRef.id, ...studentData };
  } catch (error) {
    console.error("Error adding student: ", error);
    throw new Error("Failed to add student to Firestore.");
  }
}

export async function seedStudents(studentData: Omit<Student, 'id'>[]) {
    const batch = writeBatch(db);
    const studentsCollection = collection(db, STUDENTS_COLLECTION);
    
    studentData.forEach(student => {
        const docRef = doc(studentsCollection); // Automatically generate a new document ID
        batch.set(docRef, student);
    });

    try {
        await batch.commit();
        return { success: true, message: `${studentData.length} students have been added.` };
    } catch (error) {
        console.error("Error seeding students: ", error);
        throw new Error("Failed to seed students to Firestore.");
    }
}


export async function updateStudent(studentId: string, studentData: Partial<Omit<Student, 'id'>>): Promise<void> {
  try {
    const studentDoc = doc(db, STUDENTS_COLLECTION, studentId);
    await updateDoc(studentDoc, studentData);
  } catch (error) {
    console.error("Error updating student: ", error);
    throw new Error("Failed to update student in Firestore.");
  }
}


export async function deleteStudent(studentId: string): Promise<void> {
  try {
    const studentDoc = doc(db, STUDENTS_COLLECTION, studentId);
    await deleteDoc(studentDoc);
  } catch (error) {
    console.error("Error deleting student: ", error);
    throw new Error("Failed to delete student from Firestore.");
  }
}

export async function updateStudentStatus(studentId: string, status: Student['status']): Promise<void> {
    try {
        const studentDoc = doc(db, STUDENTS_COLLECTION, studentId);
        await updateDoc(studentDoc, { status });
    } catch (error) {
        console.error("Error updating student status: ", error);
        throw new Error("Failed to update student status in Firestore.");
    }
}
