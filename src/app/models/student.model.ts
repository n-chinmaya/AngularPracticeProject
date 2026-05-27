// This interface defines the structure of a Student object
// Interface is like a blueprint that tells us what properties a Student should have
export interface Student {
  id: number;           // Unique identifier for each student
  name: string;         // Student's full name
  email: string;        // Student's email address
  grade: string;        // Student's current grade (A, B, C, D, F)
  marks: number;        // Student's total marks
  isActive: boolean;    // Is the student currently active?
}
