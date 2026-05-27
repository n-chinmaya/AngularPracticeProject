import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AboutComponent } from './pages/about/about.component';
import { AgGridDemoComponent } from './pages/ag-grid-demo/ag-grid-demo.component';

// Routes array defines all pages/routes in the application
// Each route has:
// - path: The URL path (e.g., /dashboard)
// - component: The component to display for this route
export const routes: Routes = [
  // Default route - redirect to dashboard when app starts
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'  // Match entire URL
  },
  // Dashboard route - displays the student list and management
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  // About route - displays information about the project
  {
    path: 'about',
    component: AboutComponent
  }
  ,
  // ag-Grid demo route
  {
    path: 'ag-grid',
    component: AgGridDemoComponent
  }
];
