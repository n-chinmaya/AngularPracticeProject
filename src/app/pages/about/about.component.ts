// Component import
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',  // Tag name: <app-about></app-about>
  standalone: true,  // Standalone component
  template: `
    <div class="about-container">
      <!-- Page title -->
      <h1>ℹ️ About This Project</h1>

      <!-- Project description -->
      <div class="about-content">
        <section class="about-section">
          <h2>What is the Student Dashboard?</h2>
          <p>
            This is a beginner-friendly Angular 21 application that demonstrates modern
            Angular concepts in a simple and easy-to-understand way. It helps students learn
            how to build interactive web applications with Angular.
          </p>
        </section>

        <!-- Features section -->
        <section class="about-section">
          <h2>Features Included</h2>
          <ul class="features-list">
            <li>✅ Standalone Components (no NgModules)</li>
            <li>✅ Modern &#64;if and &#64;for syntax (control flow)</li>
            <li>✅ Parent-Child Component Communication (&#64;Input/&#64;Output)</li>
            <li>✅ Routing with multiple pages</li>
            <li>✅ Service-based data management</li>
            <li>✅ Two-way data binding with [(ngModel)]</li>
            <li>✅ Event handling with (click) and (change)</li>
            <li>✅ CSS Grid and Flexbox layouts</li>
            <li>✅ Responsive design</li>
            <li>✅ TypeScript interfaces and types</li>
          </ul>
        </section>

        <!-- Technology section -->
        <section class="about-section">
          <h2>Technologies Used</h2>
          <div class="tech-grid">
            <div class="tech-card">
              <h3>Angular 21</h3>
              <p>Modern web framework with standalone components</p>
            </div>
            <div class="tech-card">
              <h3>TypeScript</h3>
              <p>Type-safe JavaScript for better development experience</p>
            </div>
            <div class="tech-card">
              <h3>CSS3</h3>
              <p>Modern styling with Grid, Flexbox, and animations</p>
            </div>
            <div class="tech-card">
              <h3>RxJS</h3>
              <p>Reactive programming library (used by Angular)</p>
            </div>
          </div>
        </section>

        <!-- Learning points section -->
        <section class="about-section">
          <h2>What You'll Learn</h2>
          <ol class="learning-list">
            <li>How to create standalone Angular components</li>
            <li>Using &#64;if and &#64;for instead of ngIf and ngFor</li>
            <li>Parent-child communication with &#64;Input and &#64;Output</li>
            <li>Creating and using Angular services</li>
            <li>Setting up routing in Angular applications</li>
            <li>Event binding with (click) and form events</li>
            <li>Two-way data binding with [(ngModel)]</li>
            <li>Component lifecycle with OnInit</li>
            <li>Building responsive layouts</li>
            <li>Best practices for beginner Angular development</li>
          </ol>
        </section>

        <!-- Getting started section -->
        <section class="about-section">
          <h2>How to Use This App</h2>
          <div class="getting-started">
            <h3>1. View Dashboard</h3>
            <p>Go to Dashboard to see the list of students and add new ones.</p>

            <h3>2. Add Students</h3>
            <p>Click "Add New Student" button to show the form and add a new student.</p>

            <h3>3. Remove Students</h3>
            <p>Click "Remove Student" on any student card to delete them.</p>

            <h3>4. Counter Demo</h3>
            <p>Use the counter in the stats section to learn about state management.</p>

            <h3>5. View About Page</h3>
            <p>You're already here! This page explains what this project is about.</p>
          </div>
        </section>

        <!-- Project info section -->
        <section class="about-section info-section">
          <h2>Project Information</h2>
          <ul class="info-list">
            <li><strong>Framework:</strong> Angular 21</li>
            <li><strong>Language:</strong> TypeScript</li>
            <li><strong>Styling:</strong> CSS3</li>
            <li><strong>Component Type:</strong> Standalone (No NgModules)</li>
            <li><strong>Architecture:</strong> Component-based with Services</li>
            <li><strong>Level:</strong> Beginner-friendly</li>
          </ul>
        </section>
      </div>
    </div>
  `,
  styles: [`
    /* Main container */
    .about-container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 2rem;
    }

    /* Page title */
    h1 {
      text-align: center;
      color: #2c3e50;
      margin-bottom: 3rem;
      font-size: 2.5rem;
    }

    /* Section styling */
    .about-section {
      margin-bottom: 3rem;
      padding: 2rem;
      background-color: #f8f9fa;
      border-radius: 8px;
      border-left: 4px solid #3498db;
    }

    .about-section h2 {
      color: #2c3e50;
      margin-top: 0;
      margin-bottom: 1rem;
    }

    .about-section p {
      color: #555;
      line-height: 1.6;
      margin: 0.5rem 0;
    }

    /* Features list */
    .features-list {
      list-style: none;
      padding: 0;
      margin: 1rem 0;
    }

    .features-list li {
      padding: 0.5rem 0;
      color: #555;
      line-height: 1.8;
    }

    /* Tech grid */
    .tech-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-top: 1.5rem;
    }

    .tech-card {
      background-color: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      text-align: center;
    }

    .tech-card h3 {
      margin: 0 0 0.5rem 0;
      color: #3498db;
    }

    .tech-card p {
      margin: 0;
      font-size: 0.9rem;
    }

    /* Learning list */
    .learning-list {
      padding-left: 1.5rem;
    }

    .learning-list li {
      color: #555;
      margin-bottom: 0.8rem;
      line-height: 1.6;
    }

    /* Getting started section */
    .getting-started {
      background-color: white;
      padding: 1.5rem;
      border-radius: 8px;
    }

    .getting-started h3 {
      color: #2c3e50;
      margin-top: 1.5rem;
      margin-bottom: 0.5rem;
    }

    .getting-started h3:first-child {
      margin-top: 0;
    }

    .getting-started p {
      color: #555;
      margin: 0.5rem 0 0 0;
    }

    /* Info list */
    .info-list {
      list-style: none;
      padding: 0;
      margin: 1rem 0;
    }

    .info-list li {
      padding: 0.5rem 0;
      color: #555;
      line-height: 1.8;
    }

    .info-list strong {
      color: #2c3e50;
    }

    /* Info section styling */
    .info-section {
      border-left-color: #27ae60;
    }

    /* Responsive design */
    @media (max-width: 768px) {
      .about-container {
        padding: 1rem;
      }

      h1 {
        font-size: 2rem;
      }

      .about-section {
        padding: 1.5rem;
      }

      .tech-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AboutComponent {}
