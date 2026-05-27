import { Component, OnInit, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef, SelectionChangedEvent } from 'ag-grid-community';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-ag-grid-demo',
  standalone: true,
  imports: [AgGridModule, FormsModule],
  template: `
    <div class="ag-demo">
      <section class="hero">
        <div>
          <p class="eyebrow">Angular + ag-Grid basics</p>
          <h2>Learn the grid in a real Angular page</h2>
          <p class="lede">
            This page shows the core ag-Grid ideas: column definitions, row data, selection,
            filtering, and how Angular components feed data into the grid.
          </p>
        </div>

        <div class="stats-panel">
          <div>
            <span class="label">Rows</span>
            <strong>{{ displayedRows.length }}</strong>
          </div>
          <div>
            <span class="label">Selected</span>
            <strong>{{ selectedStudent?.name || 'None' }}</strong>
          </div>
          <div>
            <span class="label">Quick filter</span>
            <strong>{{ quickFilterText || 'Off' }}</strong>
          </div>
        </div>
      </section>

      <section class="toolbar">
        <label>
          <span>Search rows</span>
          <input
            type="text"
            [(ngModel)]="quickFilterText"
            placeholder="Type a name, grade, email, or mark..."
          />
        </label>

        <button type="button" (click)="clearFilter()">Clear filter</button>
        <button type="button" (click)="reloadStudents()">Reload student data</button>
        <button type="button" (click)="toggleActiveOnly()">
          @if (showActiveOnly) {
            Show all rows
          } @else {
            Show active only
          }
        </button>
      </section>

      @if (showActiveOnly) {
        <div class="notice">
          Showing only active students from the Angular service.
        </div>
      }

      <div class="content-grid">
        <section class="grid-card">
          @if (isBrowser) {
            <ag-grid-angular
              class="ag-theme-alpine grid-shell"
              [rowData]="displayedRows"
              [columnDefs]="columnDefs"
              [defaultColDef]="defaultColDef"
              [quickFilterText]="quickFilterText"
              [rowSelection]="rowSelection"
              [animateRows]="true"
              (selectionChanged)="onSelectionChanged($event)">
            </ag-grid-angular>
          } @else {
            <div class="ssr-placeholder">
              The grid renders in the browser only.
            </div>
          }
        </section>

        <aside class="explain-card">
          <h3>How this works</h3>
          <ol>
            <li>Define columns with <code>ColDef[]</code>.</li>
            <li>Feed row data from <code>StudentService</code>.</li>
            <li>Bind search text with Angular forms.</li>
            <li>React to row selection with a grid event.</li>
          </ol>

          @if (selectedStudent) {
            <div class="selected-box">
              <h4>Selected row</h4>
              <p><strong>Name:</strong> {{ selectedStudent.name }}</p>
              <p><strong>Email:</strong> {{ selectedStudent.email }}</p>
              <p><strong>Grade:</strong> {{ selectedStudent.grade }}</p>
              <p><strong>Marks:</strong> {{ selectedStudent.marks }}</p>
            </div>
          } @else {
            <div class="selected-box muted">
              Select a student row to inspect the values here.
            </div>
          }
        </aside>
      </div>

      <section class="basics-list">
        <h3>What to notice</h3>
        <div class="basics-cards">
          @for (item of basics; track item.title) {
            <article>
              <h4>{{ item.title }}</h4>
              <p>{{ item.description }}</p>
            </article>
          }
        </div>
      </section>
    </div>
  `,
  styles: [`
    .ag-demo {
      max-width: 1200px;
      margin: 1.5rem auto 3rem;
      padding: 0 1.25rem;
    }

    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1.7fr) minmax(280px, 0.9fr);
      gap: 1rem;
      align-items: stretch;
      margin-bottom: 1rem;
    }

    .eyebrow {
      display: inline-block;
      padding: 0.35rem 0.7rem;
      border-radius: 999px;
      background: #e8f1ff;
      color: #174ea6;
      font-size: 0.8rem;
      font-weight: 700;
      margin: 0 0 0.75rem;
    }

    .lede {
      margin: 0.25rem 0 0;
      color: #556070;
      max-width: 60ch;
    }

    .stats-panel,
    .grid-card,
    .explain-card,
    .basics-list,
    .notice {
      background: #ffffff;
      border: 1px solid #e4e8ef;
      border-radius: 18px;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
    }

    .stats-panel {
      display: grid;
      gap: 0.75rem;
      padding: 1rem;
    }

    .stats-panel .label,
    .toolbar span {
      display: block;
      font-size: 0.78rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #718096;
      margin-bottom: 0.3rem;
    }

    .stats-panel strong {
      font-size: 1.1rem;
      color: #111827;
    }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      align-items: end;
      margin: 1rem 0;
    }

    .toolbar label {
      display: grid;
      gap: 0.35rem;
      min-width: min(100%, 360px);
      flex: 1 1 360px;
    }

    .toolbar input {
      width: 100%;
      padding: 0.8rem 0.95rem;
      border-radius: 12px;
      border: 1px solid #cfd6e4;
      font: inherit;
    }

    .toolbar button {
      border: none;
      border-radius: 999px;
      padding: 0.8rem 1rem;
      background: #174ea6;
      color: white;
      font: inherit;
      cursor: pointer;
    }

    .toolbar button:hover {
      background: #123c80;
    }

    .notice {
      padding: 0.8rem 1rem;
      margin-bottom: 1rem;
      background: #f0f7ff;
      color: #174ea6;
    }

    .content-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.8fr) minmax(280px, 0.8fr);
      gap: 1rem;
      align-items: start;
    }

    .grid-card {
      padding: 0.75rem;
      overflow: hidden;
    }

    .grid-shell {
      width: 100%;
      height: 460px;
    }

    .ssr-placeholder {
      min-height: 460px;
      display: grid;
      place-items: center;
      color: #6b7280;
      background: linear-gradient(135deg, #f8fafc, #eef2ff);
      border: 1px dashed #cfd6e4;
      border-radius: 16px;
      text-align: center;
      padding: 1rem;
    }

    .explain-card,
    .basics-list {
      padding: 1.1rem;
    }

    .explain-card h3,
    .basics-list h3 {
      margin-top: 0;
    }

    .explain-card ol {
      margin: 0;
      padding-left: 1.1rem;
      color: #4b5563;
      display: grid;
      gap: 0.55rem;
    }

    .selected-box {
      margin-top: 1rem;
      padding: 0.9rem;
      border-radius: 14px;
      background: #f8fafc;
      border: 1px solid #e5e7eb;
    }

    .selected-box.muted {
      color: #6b7280;
      font-style: italic;
    }

    .basics-list {
      margin-top: 1rem;
    }

    .basics-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 0.75rem;
    }

    .basics-cards article {
      border: 1px solid #e5e7eb;
      border-radius: 14px;
      padding: 0.9rem;
      background: #fbfdff;
    }

    .basics-cards h4 {
      margin: 0 0 0.4rem;
      color: #111827;
    }

    code {
      background: #eef2ff;
      padding: 0.15rem 0.3rem;
      border-radius: 6px;
    }

    @media (max-width: 960px) {
      .hero,
      .content-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AgGridDemoComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  columnDefs: ColDef[] = [
    { field: 'id', headerName: 'ID', width: 90, pinned: 'left' },
    { field: 'name', headerName: 'Student Name', filter: true },
    { field: 'email', headerName: 'Email', filter: true },
    { field: 'grade', headerName: 'Grade', filter: true, width: 120 },
    { field: 'marks', headerName: 'Marks', filter: 'agNumberColumnFilter', width: 120 },
    { field: 'isActive', headerName: 'Active', width: 120 }
  ];

  defaultColDef: ColDef = {
    sortable: true,
    filter: true,
    resizable: true,
    flex: 1,
    minWidth: 140
  };

  rowSelection: 'single' = 'single';
  quickFilterText = '';
  showActiveOnly = false;
  rowData: Student[] = [];
  selectedStudent: Student | null = null;

  basics = [
    {
      title: 'Column definitions',
      description: 'Each column is declared in TypeScript, so you keep the grid structure close to your Angular component.'
    },
    {
      title: 'Row data from a service',
      description: 'This page reads students from StudentService, so the grid uses the same data as the rest of the app.'
    },
    {
      title: 'Angular control flow',
      description: 'The page uses @if and @for to show notes, selected-row details, and the learning cards.'
    }
  ];

  constructor(private studentService: StudentService) {}

  get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.reloadStudents();
  }

  reloadStudents(): void {
    this.rowData = this.studentService.getStudents();
    this.selectedStudent = null;
  }

  clearFilter(): void {
    this.quickFilterText = '';
  }

  toggleActiveOnly(): void {
    this.showActiveOnly = !this.showActiveOnly;
    this.reloadStudents();
  }

  get displayedRows(): Student[] {
    return this.showActiveOnly
      ? this.rowData.filter(student => student.isActive)
      : this.rowData;
  }

  onSelectionChanged(event: SelectionChangedEvent): void {
    const [selected] = event.api.getSelectedRows() as Student[];
    this.selectedStudent = selected ?? null;
  }
}
