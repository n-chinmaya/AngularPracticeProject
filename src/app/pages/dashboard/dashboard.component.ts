// Component imports
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentListComponent } from '../../components/student-list/student-list.component';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

// FormsModule: Needed for ngModel (two-way binding)
// OnInit: Lifecycle hook to run code when component initializes

@Component({
  selector: 'app-dashboard',  // Tag name: <app-dashboard></app-dashboard>
  standalone: true,  // Standalone component
  imports: [StudentListComponent, FormsModule],  // Import child component and FormsModule
  template: `
    <div class="dashboard-container">
      <!-- Page title -->
      <h1>👨‍🎓 Student Dashboard</h1>

      <!-- Counter section -->
      <div class="stats-section">
        <div class="stat-card">
          <h3>Total Students</h3>
          <p class="stat-number">{{ totalStudents }}</p>
        </div>

        <div class="stat-card">
          <h3>Active Students</h3>
          <p class="stat-number">{{ activeStudents }}</p>
        </div>

        <div class="stat-card">
          <h3>Counter Demo</h3>
          <p class="stat-number">{{ counter }}</p>
          <button class="btn-increment" (click)="incrementCounter()">
            Increment
          </button>
          <button class="btn-reset" (click)="resetCounter()">
            Reset
          </button>
        </div>
      </div>

      <!-- Toggle section using @if -->
      <div class="toggle-section">
        <button class="btn-toggle" (click)="toggleAddForm()">
          @if (showAddForm) {
            ❌ Hide Form
          } @else {
            ➕ Add New Student
          }
        </button>

        <!-- Show/hide add student form using @if -->
        @if (showAddForm) {
          <div class="add-student-form">
            <h3>Add New Student</h3>

            <!-- Input fields with two-way binding using [(ngModel)] -->
            <div class="form-group">
              <label>Student Name:</label>
              <input
                type="text"
                [(ngModel)]="newStudent.name"
                placeholder="Enter student name"
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label>Email:</label>
              <input
                type="email"
                [(ngModel)]="newStudent.email"
                placeholder="Enter email"
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label>Marks:</label>
              <input
                type="number"
                [(ngModel)]="newStudent.marks"
                placeholder="Enter marks"
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label>Grade:</label>
              <select [(ngModel)]="newStudent.grade" class="form-input">
                <option value="">-- Select Grade --</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
                <option value="F">F</option>
              </select>
            </div>

            <!-- Button to add student -->
            <button class="btn-submit" (click)="addNewStudent()">
              ✅ Add Student
            </button>
          </div>
        }
      </div>

      <!-- Display student list -->
      <app-student-list></app-student-list>
    </div>
  `,
  styles: [`
    /* Dashboard container */
    .dashboard-container {
      padding: 2rem 0;
    }

    /* Main title */
    h1 {
      text-align: center;
      color: #2c3e50;
      margin-bottom: 2rem;
      font-size: 2.5rem;
    }

    /* Stats section with cards */
    .stats-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      max-width: 1200px;
      margin: 2rem auto;
      padding: 0 2rem;
    }

    /* Individual stat card styling */
    .stat-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 2rem;
      border-radius: 10px;
      text-align: center;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }

    .stat-card h3 {
      margin: 0 0 1rem 0;
      font-size: 1rem;
      font-weight: 500;
      opacity: 0.9;
    }

    /* Large stat number */
    .stat-number {
      font-size: 2.5rem;
      font-weight: bold;
      margin: 0;
    }

    /* Buttons in stat card */
    .btn-increment,
    .btn-reset {
      margin-top: 1rem;
      margin-right: 0.5rem;
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 0.9rem;
      font-weight: 500;
      color: white;
    }

    .btn-increment {
      background-color: rgba(255, 255, 255, 0.3);
      transition: background-color 0.3s;
    }

    .btn-increment:hover {
      background-color: rgba(255, 255, 255, 0.5);
    }

    .btn-reset {
      background-color: rgba(255, 255, 255, 0.2);
    }

    .btn-reset:hover {
      background-color: rgba(255, 255, 255, 0.4);
    }

    /* Toggle section */
    .toggle-section {
      max-width: 1200px;
      margin: 2rem auto;
      padding: 0 2rem;
    }

    /* Toggle button */
    .btn-toggle {
      background-color: #3498db;
      color: white;
      border: none;
      padding: 1rem 2rem;
      border-radius: 5px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      transition: background-color 0.3s ease;
    }

    .btn-toggle:hover {
      background-color: #2980b9;
    }

    /* Add student form styling */
    .add-student-form {
      margin-top: 2rem;
      padding: 2rem;
      background-color: #f8f9fa;
      border-radius: 8px;
      border-left: 4px solid #3498db;
    }

    .add-student-form h3 {
      margin-top: 0;
      color: #2c3e50;
    }

    /* Form group styling */
    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      color: #2c3e50;
      font-weight: 500;
    }

    /* Form input styling */
    .form-input {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 5px;
      font-size: 1rem;
      box-sizing: border-box;
      transition: border-color 0.3s;
    }

    .form-input:focus {
      outline: none;
      border-color: #3498db;
      box-shadow: 0 0 5px rgba(52, 152, 219, 0.3);
    }

    /* Submit button */
    .btn-submit {
      background-color: #27ae60;
      color: white;
      border: none;
      padding: 1rem 2rem;
      border-radius: 5px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      transition: background-color 0.3s ease;
    }

    .btn-submit:hover {
      background-color: #229954;
    }
  `]
})
export class DashboardComponent implements OnInit {
  // Statistics
  totalStudents = 0;
  activeStudents = 0;

  // Counter for demo purposes
  counter = 0;

  // Toggle form visibility
  showAddForm = false;

  // Form data for new student
  newStudent = {
    name: '',
    email: '',
    marks: 0,
    grade: '',
    isActive: true
  };

  // Inject StudentService via constructor
  constructor(private studentService: StudentService) {}

  // ngOnInit runs when component is created
  ngOnInit(): void {
    this.updateStats();
  }

  // Method to update statistics
  updateStats(): void {
    const students = this.studentService.getStudents();
    this.totalStudents = students.length;
    this.activeStudents = this.studentService.getActiveStudentsCount();
  }

  // Method to increment counter
  incrementCounter(): void {
    this.counter++;
  }

  // Method to reset counter
  resetCounter(): void {
    this.counter = 0;
  }

  // Method to toggle add form visibility
  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
  }

  // Method to add new student
  addNewStudent(): void {
    // Validate form data
    if (!this.newStudent.name || !this.newStudent.email || !this.newStudent.grade) {
      alert('Please fill in all required fields!');
      return;
    }

    // Add student using service
    this.studentService.addStudent({
      name: this.newStudent.name,
      email: this.newStudent.email,
      marks: this.newStudent.marks,
      grade: this.newStudent.grade,
      isActive: this.newStudent.isActive
    });

    // Reset form
    this.newStudent = {
      name: '',
      email: '',
      marks: 0,
      grade: '',
      isActive: true
    };

    // Hide form
    this.showAddForm = false;

    // Update statistics
    this.updateStats();

    // Show success message
    alert('Student added successfully!');
  }
}
