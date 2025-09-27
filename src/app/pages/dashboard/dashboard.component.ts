import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DashboardCard {
  title: string;
  value: string | number;
  icon: string;
  trend: number;
  color: string;
}

interface ChartData {
  labels: string[];
  datasets: any[];
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard fade-in">
      <div class="dashboard-header">
        <h1>Dashboard Overview</h1>
        <p class="dashboard-subtitle">Welcome back! Here's what's happening with your projects.</p>
      </div>

      <!-- Stats Cards -->
      <div class="stats-grid grid grid-4">
        <div class="card stat-card" *ngFor="let card of statsCards">
          <div class="stat-header">
            <div class="stat-icon" [style.background]="card.color">
              <div [innerHTML]="card.icon"></div>
            </div>
            <div class="stat-trend" [class]="card.trend >= 0 ? 'trend-up' : 'trend-down'">
              <span>{{ card.trend >= 0 ? '+' : '' }}{{ card.trend }}%</span>
            </div>
          </div>
          <div class="stat-content">
            <h3>{{ card.value }}</h3>
            <p>{{ card.title }}</p>
          </div>
        </div>
      </div>

      <!-- Charts and Recent Activity -->
      <div class="dashboard-content grid grid-2">
        <!-- Recent Projects -->
        <div class="card">
          <div class="card-header">
            <h3>Recent Projects</h3>
            <button class="btn btn-primary btn-sm">View All</button>
          </div>
          <div class="project-list">
            <div class="project-item" *ngFor="let project of recentProjects">
              <div class="project-info">
                <div class="project-avatar" [style.background]="project.color">
                  {{ project.name.charAt(0) }}
                </div>
                <div class="project-details">
                  <h4>{{ project.name }}</h4>
                  <p>{{ project.description }}</p>
                </div>
              </div>
              <div class="project-status">
                <span class="status-badge" [class]="'status-' + project.status.toLowerCase()">
                  {{ project.status }}
                </span>
                <span class="project-date">{{ project.date }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Activity Feed -->
        <div class="card">
          <div class="card-header">
            <h3>Recent Activity</h3>
            <button class="btn btn-secondary btn-sm">View All</button>
          </div>
          <div class="activity-list">
            <div class="activity-item" *ngFor="let activity of recentActivity">
              <div class="activity-icon" [style.background]="activity.color">
                <div [innerHTML]="activity.icon"></div>
              </div>
              <div class="activity-content">
                <p>{{ activity.message }}</p>
                <span class="activity-time">{{ activity.time }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Performance Chart Placeholder -->
      <div class="card">
        <div class="card-header">
          <h3>Performance Overview</h3>
          <div class="chart-controls">
            <button class="btn btn-secondary btn-sm">Last 7 days</button>
            <button class="btn btn-primary btn-sm">Last 30 days</button>
          </div>
        </div>
        <div class="chart-container">
          <div class="chart-placeholder">
            <div class="chart-bars">
              <div class="bar" style="height: 60%"></div>
              <div class="bar" style="height: 80%"></div>
              <div class="bar" style="height: 45%"></div>
              <div class="bar" style="height: 90%"></div>
              <div class="bar" style="height: 70%"></div>
              <div class="bar" style="height: 55%"></div>
              <div class="bar" style="height: 85%"></div>
            </div>
            <p class="chart-label">Performance metrics visualization</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      max-width: 100%;
    }

    .dashboard-header {
      margin-bottom: 2rem;
    }

    .dashboard-subtitle {
      color: #64748b;
      font-size: 1.125rem;
      margin: 0;
    }

    .stats-grid {
      margin-bottom: 2rem;
    }

    .stat-card {
      padding: 1.5rem;
    }

    .stat-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1rem;
    }

    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
    }

    .stat-trend {
      font-size: 0.875rem;
      font-weight: 600;
    }

    .trend-up {
      color: #059669;
    }

    .trend-down {
      color: #dc2626;
    }

    .stat-content h3 {
      font-size: 2rem;
      font-weight: 700;
      margin-bottom: 0.25rem;
      color: #1e293b;
    }

    .stat-content p {
      color: #64748b;
      margin: 0;
    }

    .dashboard-content {
      margin-bottom: 2rem;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid #e5e7eb;
    }

    .card-header h3 {
      margin: 0;
      color: #1e293b;
    }

    .btn-sm {
      padding: 0.5rem 1rem;
      font-size: 0.8rem;
    }

    .project-list, .activity-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .project-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      transition: all 0.2s ease;
    }

    .project-item:hover {
      border-color: #2563eb;
      transform: translateY(-1px);
    }

    .project-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .project-avatar {
      width: 40px;
      height: 40px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 600;
    }

    .project-details h4 {
      margin: 0 0 0.25rem 0;
      color: #1e293b;
    }

    .project-details p {
      margin: 0;
      color: #64748b;
      font-size: 0.875rem;
    }

    .project-status {
      text-align: right;
    }

    .project-date {
      display: block;
      color: #64748b;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }

    .activity-item {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
    }

    .activity-icon {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      flex-shrink: 0;
    }

    .activity-content p {
      margin: 0 0 0.25rem 0;
      color: #1e293b;
    }

    .activity-time {
      color: #64748b;
      font-size: 0.875rem;
    }

    .chart-container {
      height: 300px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .chart-placeholder {
      text-align: center;
    }

    .chart-bars {
      display: flex;
      align-items: end;
      justify-content: center;
      gap: 1rem;
      height: 200px;
      margin-bottom: 1rem;
    }

    .bar {
      width: 40px;
      background: linear-gradient(135deg, #2563eb, #3b82f6);
      border-radius: 4px 4px 0 0;
      transition: all 0.3s ease;
    }

    .bar:hover {
      background: linear-gradient(135deg, #1d4ed8, #2563eb);
      transform: scale(1.05);
    }

    .chart-label {
      color: #64748b;
      margin: 0;
    }

    .chart-controls {
      display: flex;
      gap: 0.5rem;
    }
  `]
})
export class DashboardComponent implements OnInit {
  statsCards: DashboardCard[] = [
    {
      title: 'Total Users',
      value: '2,847',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
      trend: 12,
      color: '#2563eb'
    },
    {
      title: 'Active Projects',
      value: '156',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>',
      trend: 8,
      color: '#059669'
    },
    {
      title: 'Revenue',
      value: '$284K',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
      trend: 23,
      color: '#7c3aed'
    },
    {
      title: 'Completion Rate',
      value: '94.2%',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg>',
      trend: -2,
      color: '#dc2626'
    }
  ];

  recentProjects = [
    {
      name: 'E-commerce Platform',
      description: 'Modern shopping experience with React',
      status: 'Active',
      date: '2 hours ago',
      color: '#3b82f6'
    },
    {
      name: 'Data Analytics Dashboard',
      description: 'Business intelligence and reporting',
      status: 'Pending',
      date: '5 hours ago',
      color: '#059669'
    },
    {
      name: 'Mobile Banking App',
      description: 'Secure financial transactions',
      status: 'Active',
      date: '1 day ago',
      color: '#7c3aed'
    },
    {
      name: 'Content Management System',
      description: 'Enterprise CMS solution',
      status: 'Inactive',
      date: '2 days ago',
      color: '#dc2626'
    }
  ];

  recentActivity = [
    {
      message: 'New user registered from Marketing team',
      time: '5 minutes ago',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
      color: '#2563eb'
    },
    {
      message: 'Project "E-commerce Platform" was updated',
      time: '12 minutes ago',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>',
      color: '#059669'
    },
    {
      message: 'Monthly report generated successfully',
      time: '1 hour ago',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14,2 14,8 20,8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
      color: '#7c3aed'
    },
    {
      message: 'System backup completed',
      time: '3 hours ago',
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>',
      color: '#059669'
    }
  ];

  ngOnInit() {
    // Component initialization
  }
}