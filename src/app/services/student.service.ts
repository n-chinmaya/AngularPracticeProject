// Importing necessary dependencies
import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

// @Injectable decorator makes this class available throughout the app
// This service will manage all student-related data and operations
@Injectable({
  providedIn: 'root'  // This makes the service available globally in the app
})
export class StudentService {
  // Array to store all students
  // In a real app, this data would come from a backend API
  private students: Student[] = [
    {
      id: 1,
      name: 'Arjun Kumar',
      email: 'arjun@example.com',
      grade: 'A',
      marks: 95,
      isActive: true
    },
    {
      id: 2,
      name: 'Priya Singh',
      email: 'priya@example.com',
      grade: 'A',
      marks: 92,
      isActive: true
    },
    {
      id: 3,
      name: 'Rohit Patel',
      email: 'rohit@example.com',
      grade: 'B',
      marks: 85,
      isActive: true
    },
    {
      id: 4,
      name: 'Ananya Sharma',
      email: 'ananya@example.com',
      grade: 'B',
      marks: 88,
      isActive: false
    }
  ];

  constructor() {}

  // Method to get all students
  // Returns a copy of the students array to prevent direct manipulation
  getStudents(): Student[] {
    return [...this.students];
  }

  // Method to add a new student
  // We generate a new ID based on the highest existing ID
  addStudent(student: Omit<Student, 'id'>): void {
    const newId = this.students.length > 0
      ? Math.max(...this.students.map(s => s.id)) + 1
      : 1;

    const newStudent: Student = {
      id: newId,
      ...student
    };

    this.students.push(newStudent);
  }

  // Method to get a single student by ID
  getStudentById(id: number): Student | undefined {
    return this.students.find(student => student.id === id);
  }

  // Method to remove a student by ID
  removeStudent(id: number): void {
    this.students = this.students.filter(student => student.id !== id);
  }

  // Method to get count of active students
  getActiveStudentsCount(): number {
    return this.students.filter(student => student.isActive).length;
  }
}
