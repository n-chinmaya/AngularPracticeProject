// Import necessary dependencies
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

// RouterOutlet: This is where Angular will display the routed components
// NavbarComponent: Navigation bar to switch between pages

@Component({
  selector: 'app-root',  // Root component tag: <app-root></app-root>
  standalone: true,  // Standalone component (no NgModule needed)
  imports: [RouterOutlet, NavbarComponent],  // Import required dependencies
  template: `
    <!-- Navbar component - always visible -->
    <app-navbar></app-navbar>

    <!-- Router outlet - displays routed components here -->
    <!-- When user navigates to /dashboard, DashboardComponent displays here -->
    <!-- When user navigates to /about, AboutComponent displays here -->
    <router-outlet></router-outlet>
  `,
  styleUrl: './app.css'
})
export class App {
  // Main app component
  // This component acts as the shell for the entire application
  // It displays the navbar and router outlet for page navigation
}
