import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="reports-page fade-in">
      <div class="page-header">
        <div class="header-content">
          <h1>Reports</h1>
          <p class="page-subtitle">Generate and manage comprehensive reports</p>
        </div>
      </div>

      <div class="reports-content">
        <div class="card">
          <div class="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14,2 14,8 20,8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
            </svg>
            <h3>Reports Coming Soon</h3>
            <p>Advanced reporting features are being developed and will be available in the next update.</p>
            <button class="btn btn-primary">Get Notified</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .reports-page {
      max-width: 100%;
    }

    .page-header {
      margin-bottom: 2rem;
    }

    .header-content h1 {
      margin-bottom: 0.5rem;
    }

    .page-subtitle {
      color: #64748b;
      margin: 0;
    }

    .reports-content {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 400px;
    }

    .empty-state {
      text-align: center;
      padding: 3rem 2rem;
      max-width: 400px;
    }

    .empty-state svg {
      color: #9ca3af;
      margin-bottom: 1.5rem;
    }

    .empty-state h3 {
      margin-bottom: 1rem;
      color: #374151;
    }

    .empty-state p {
      color: #64748b;
      margin-bottom: 2rem;
      line-height: 1.6;
    }
  `]
})
export class ReportsComponent {}