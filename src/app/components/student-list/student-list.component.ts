// Component imports
import { Component, OnInit } from '@angular/core';
import { StudentCardComponent } from '../student-card/student-card.component';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

// OnInit is a lifecycle hook that runs when component initializes

@Component({
  selector: 'app-student-list',  // Tag name: <app-student-list></app-student-list>
  standalone: true,  // Standalone component
  imports: [StudentCardComponent],  // Import child component
  template: `
    <div class="student-list-container">
      <!-- Check if there are any students using @if -->
      @if (students.length > 0) {
        <!-- Title -->
        <h2>📋 All Students ({{ students.length }})</h2>

        <!-- Grid to display student cards -->
        <div class="students-grid">
          <!-- Loop through students using @for -->
          <!-- This replaces the old *ngFor directive -->
          @for (student of students; track student.id) {
            <!-- Use app-student-card component for each student -->
            <!-- Pass student data DOWN to child using @Input -->
            <!-- Listen for deleteStudent event coming UP from child -->
            <app-student-card
              [student]="student"
              (deleteStudent)="removeStudent($event)"
            ></app-student-card>
          }
        </div>
      } @else {
        <!-- Show message when no students exist -->
        <div class="no-students">
          <p>No students found. Add one to get started!</p>
        </div>
      }
    </div>
  `,
  styles: [`
    /* Container styling */
    .student-list-container {
      max-width: 1200px;
      margin: 2rem auto;
      padding: 0 2rem;
    }

    /* Title styling */
    h2 {
      color: #2c3e50;
      margin-bottom: 2rem;
      font-size: 1.8rem;
    }

    /* Grid layout for student cards */
    .students-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    /* Empty state message */
    .no-students {
      text-align: center;
      padding: 3rem 2rem;
      background-color: #f5f5f5;
      border-radius: 8px;
      color: #7f8c8d;
    }

    .no-students p {
      font-size: 1.1rem;
      margin: 0;
    }
  `]
})
export class StudentListComponent implements OnInit {
  // Array to hold students data
  students: Student[] = [];

  // Inject StudentService via constructor
  // Dependency injection: Angular provides the service automatically
  constructor(private studentService: StudentService) {}

  // ngOnInit runs when component is first created
  // Load students from service
  ngOnInit(): void {
    this.loadStudents();
  }

  // Method to load students from service
  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }

  // Method to remove a student
  // This is called when child component emits deleteStudent event
  removeStudent(studentId: number): void {
    // Confirm before deleting
    const confirmDelete = confirm('Are you sure you want to remove this student?');

    if (confirmDelete) {
      // Call service to remove student
      this.studentService.removeStudent(studentId);
      // Reload students list
      this.loadStudents();
    }
  }
}
