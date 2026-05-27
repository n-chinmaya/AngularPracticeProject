// Component imports
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgClass } from '@angular/common';
import { Student } from '../../models/student.model';

// @Input: Receives data from parent component
// @Output & EventEmitter: Sends events/data to parent component

@Component({
  selector: 'app-student-card',  // Tag name: <app-student-card></app-student-card>
  standalone: true,  // Standalone component
  imports: [NgClass],
  template: `
    <!-- Card container for displaying one student -->
    <div class="student-card">
      <!-- Student name -->
      <h3 class="student-name">{{ student.name }}</h3>

      <!-- Student details -->
      <div class="student-details">
        <p><strong>Email:</strong> {{ student.email }}</p>
        <p><strong>Marks:</strong> {{ student.marks }}/100</p>
        <p><strong>Grade:</strong> <span class="grade" [ngClass]="'grade-' + student.grade">{{ student.grade }}</span></p>
        <!-- Display active status with @if -->
        @if (student.isActive) {
          <p class="status-active">✅ Active Student</p>
        } @else {
          <p class="status-inactive">❌ Inactive Student</p>
        }
      </div>

      <!-- Delete button that sends event to parent -->
      <button class="btn-delete" (click)="onDelete()">Remove Student</button>
    </div>
  `,
  styles: [`
    /* Card styling */
    .student-card {
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 1.5rem;
      background-color: #f9f9f9;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .student-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .student-name {
      margin: 0 0 1rem 0;
      color: #2c3e50;
      font-size: 1.2rem;
    }

    .student-details {
      margin-bottom: 1rem;
    }

    .student-details p {
      margin: 0.5rem 0;
      color: #555;
      font-size: 0.95rem;
    }

    /* Grade styling based on grade value */
    .grade {
      padding: 0.2rem 0.6rem;
      border-radius: 4px;
      font-weight: bold;
      color: white;
    }

    .grade-A {
      background-color: #27ae60;  /* Green for A */
    }

    .grade-B {
      background-color: #f39c12;  /* Orange for B */
    }

    .grade-C {
      background-color: #e74c3c;  /* Red for C */
    }

    /* Status text colors */
    .status-active {
      color: #27ae60;
      font-weight: bold;
    }

    .status-inactive {
      color: #e74c3c;
      font-weight: bold;
    }

    /* Delete button styling */
    .btn-delete {
      background-color: #e74c3c;
      color: white;
      border: none;
      padding: 0.7rem 1.5rem;
      border-radius: 5px;
      cursor: pointer;
      font-size: 0.95rem;
      font-weight: 500;
      transition: background-color 0.3s ease;
    }

    .btn-delete:hover {
      background-color: #c0392b;
    }
  `]
})
export class StudentCardComponent {
  // @Input receives student data from parent component
  // This is how we pass data DOWN from parent to child
  @Input() student!: Student;

  // @Output emits an event when student needs to be deleted
  // This is how we send data UP from child to parent
  @Output() deleteStudent = new EventEmitter<number>();

  // Method called when delete button is clicked
  // Emits the student ID to parent component
  onDelete(): void {
    this.deleteStudent.emit(this.student.id);
  }
}
