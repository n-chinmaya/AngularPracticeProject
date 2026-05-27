// Component imports
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// RouterLink allows us to navigate between pages using routerLink attribute

@Component({
  selector: 'app-navbar',  // This is the tag name we'll use in HTML
  standalone: true,  // This is a standalone component (doesn't need NgModule)
  imports: [RouterLink],  // Import RouterLink for navigation
  template: `
    <!-- Navigation bar container -->
    <nav class="navbar">
      <div class="navbar-container">
        <!-- App logo/title -->
        <h1 class="navbar-title">📚 Student Dashboard</h1>

        <!-- Navigation links -->
        <ul class="nav-links">
          <!-- Link to dashboard page -->
          <li>
            <a routerLink="/dashboard" class="nav-link">Dashboard</a>
          </li>
          <!-- Link to about page -->
          <li>
            <a routerLink="/about" class="nav-link">About</a>
          </li>
          <li>
            <a routerLink="/ag-grid" class="nav-link">ag-Grid Demo</a>
          </li>
        </ul>
      </div>
    </nav>
  `,
  styles: [`
    /* Navbar styling */
    .navbar {
      background-color: #2c3e50;
      color: white;
      padding: 1rem 0;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    }

    .navbar-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 2rem;
    }

    .navbar-title {
      font-size: 1.5rem;
      margin: 0;
      font-weight: bold;
    }

    .nav-links {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 2rem;
    }

    .nav-link {
      color: white;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;
    }

    .nav-link:hover {
      color: #3498db;
    }
  `]
})
export class NavbarComponent {}
