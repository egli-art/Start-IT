import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Project {
  id: number;
  name: string;
  description: string;
  status: 'Active' | 'Completed' | 'On Hold' | 'Planning';
  progress: number;
  startDate: string;
  endDate: string;
  team: string[];
  priority: 'High' | 'Medium' | 'Low';
  budget: number;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="projects-page fade-in">
      <div class="page-header">
        <div class="header-content">
          <h1>Project Management</h1>
          <p class="page-subtitle">Track and manage all your projects in one place</p>
        </div>
        <button class="btn btn-primary" (click)="showAddProject = true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          New Project
        </button>
      </div>

      <!-- Project Stats -->
      <div class="stats-grid grid grid-4">
        <div class="card stat-card">
          <div class="stat-icon active">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ getProjectsByStatus('Active').length }}</h3>
            <p>Active Projects</p>
          </div>
        </div>

        <div class="card stat-card">
          <div class="stat-icon completed">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="20,6 9,17 4,12"></polyline>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ getProjectsByStatus('Completed').length }}</h3>
            <p>Completed</p>
          </div>
        </div>

        <div class="card stat-card">
          <div class="stat-icon planning">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12,6 12,12 16,14"></polyline>
            </svg>
          </div>
          <div class="stat-content">
            <h3>{{ getProjectsByStatus('Planning').length }}</h3>
            <p>In Planning</p>
          </div>
        </div>

        <div class="card stat-card">
          <div class="stat-icon budget">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
          </div>
          <div class="stat-content">
            <h3>${{ }}K</h3>
            <p>Total Budget</p>
          </div>
        </div>
      </div>

      <!-- Projects Grid -->
      <div class="projects-grid grid grid-3">
        <div class="card project-card" *ngFor="let project of projects">
          <div class="project-header">
            <div class="project-meta">
              <span class="status-badge" [class]="'status-' + project.status.toLowerCase().replace(' ', '-')">
                {{ project.status }}
              </span>
              <span class="priority-badge" [class]="'priority-' + project.priority.toLowerCase()">
                {{ project.priority }} Priority
              </span>
            </div>
            <div class="project-actions">
              <button class="action-btn" (click)="editProject(project)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
              </button>
            </div>
          </div>

          <div class="project-content">
            <h3>{{ project.name }}</h3>
            <p>{{ project.description }}</p>

            <div class="progress-section">
              <div class="progress-header">
                <span>Progress</span>
                <span class="progress-value">{{ project.progress }}%</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" [style.width.%]="project.progress"></div>
              </div>
            </div>

            <div class="project-details">
              <div class="detail-item">
                <span class="detail-label">Start Date:</span>
                <span>{{ formatDate(project.startDate) }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">End Date:</span>
                <span>{{ formatDate(project.endDate) }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Budget:</span>
                <span>\${{ project.budget.toLocaleString() }}</span>
              </div>
            </div>

            <div class="team-section">
              <span class="team-label">Team:</span>
              <div class="team-avatars">
                <div class="team-avatar" *ngFor="let member of project.team.slice(0, 3)">
                  {{ getInitials(member) }}
                </div>
                <div class="team-more" *ngIf="project.team.length > 3">
                  +{{ project.team.length - 3 }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Add Project Modal -->
      <div class="modal-overlay" *ngIf="showAddProject" (click)="showAddProject = false">
        <div class="modal" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>Create New Project</h3>
            <button class="modal-close" (click)="showAddProject = false">×</button>
          </div>
          <div class="modal-content">
            <form (submit)="addProject($event)">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Project Name</label>
                  <input type="text" class="form-control" [(ngModel)]="newProject.name" name="name" required>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Priority</label>
                  <select class="form-control" [(ngModel)]="newProject.priority" name="priority" required>
                    <option value="">Select Priority</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>
              
              <div class="form-group">
                <label class="form-label">Description</label>
                <textarea class="form-control" rows="3" [(ngModel)]="newProject.description" name="description" required></textarea>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Start Date</label>
                  <input type="date" class="form-control" [(ngModel)]="newProject.startDate" name="startDate" required>
                </div>
                
                <div class="form-group">
                  <label class="form-label">End Date</label>
                  <input type="date" class="form-control" [(ngModel)]="newProject.endDate" name="endDate" required>
                </div>
              </div>
              
              <div class="form-group">
                <label class="form-label">Budget ($)</label>
                <input type="number" class="form-control" [(ngModel)]="newProject.budget" name="budget" required>
              </div>
              
              <div class="modal-actions">
                <button type="button" class="btn btn-secondary" (click)="showAddProject = false">Cancel</button>
                <button type="submit" class="btn btn-primary">Create Project</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .projects-page {
      max-width: 100%;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 2rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .header-content h1 {
      margin-bottom: 0.5rem;
    }

    .page-subtitle {
      color: #64748b;
      margin: 0;
    }

    .stats-grid {
      margin-bottom: 2rem;
    }

    .stat-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.5rem;
    }

    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      flex-shrink: 0;
    }

    .stat-icon.active { background: #2563eb; }
    .stat-icon.completed { background: #059669; }
    .stat-icon.planning { background: #7c3aed; }
    .stat-icon.budget { background: #dc2626; }

    .stat-content h3 {
      font-size: 2rem;
      font-weight: 700;
      margin-bottom: 0.25rem;
      color: #1e293b;
    }

    .stat-content p {
      color: #64748b;
      margin: 0;
      font-size: 0.875rem;
    }

    .projects-grid {
      gap: 1.5rem;
    }

    .project-card {
      padding: 0;
      overflow: hidden;
      transition: all 0.3s ease;
    }

    .project-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    }

    .project-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding: 1.5rem;
      background: #f8fafc;
      border-bottom: 1px solid #e5e7eb;
    }

    .project-meta {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .status-badge {
      font-size: 0.75rem;
      font-weight: 600;
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      text-transform: uppercase;
    }

    .status-active { background: #dbeafe; color: #2563eb; }
    .status-completed { background: #d1fae5; color: #059669; }
    .status-on-hold { background: #fef3c7; color: #d97706; }
    .status-planning { background: #ede9fe; color: #7c3aed; }

    .priority-badge {
      font-size: 0.75rem;
      font-weight: 500;
      padding: 0.125rem 0.5rem;
      border-radius: 4px;
    }

    .priority-high { background: #fee2e2; color: #dc2626; }
    .priority-medium { background: #fef3c7; color: #d97706; }
    .priority-low { background: #dcfce7; color: #16a34a; }

    .project-actions .action-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      background: white;
      color: #64748b;
      transition: all 0.2s ease;
    }

    .project-actions .action-btn:hover {
      background: #2563eb;
      color: white;
    }

    .project-content {
      padding: 1.5rem;
    }

    .project-content h3 {
      margin-bottom: 0.75rem;
      color: #1e293b;
    }

    .project-content p {
      color: #64748b;
      margin-bottom: 1.5rem;
      line-height: 1.5;
    }

    .progress-section {
      margin-bottom: 1.5rem;
    }

    .progress-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }

    .progress-header span:first-child {
      font-weight: 500;
      color: #374151;
    }

    .progress-value {
      font-weight: 600;
      color: #2563eb;
    }

    .progress-bar {
      height: 8px;
      background: #f3f4f6;
      border-radius: 9999px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #2563eb, #3b82f6);
      border-radius: 9999px;
      transition: width 0.5s ease;
    }

    .project-details {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .detail-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.875rem;
    }

    .detail-label {
      color: #64748b;
      font-weight: 500;
    }

    .team-section {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .team-label {
      font-weight: 500;
      color: #374151;
      font-size: 0.875rem;
    }

    .team-avatars {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .team-avatar {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: #2563eb;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 600;
      border: 2px solid white;
    }

    .team-avatar:nth-child(2) { background: #059669; }
    .team-avatar:nth-child(3) { background: #7c3aed; }

    .team-more {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: #64748b;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 600;
      border: 2px solid white;
    }

    /* Modal Styles */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      animation: fadeIn 0.2s ease;
    }

    .modal {
      background: white;
      border-radius: 12px;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
      width: 90%;
      max-width: 600px;
      max-height: 90vh;
      overflow-y: auto;
      animation: slideIn 0.3s ease;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: scale(0.95) translateY(-10px);
      }
      to {
        opacity: 1;
        transform: scale(1) translateY(0);
      }
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem;
      border-bottom: 1px solid #e5e7eb;
    }

    .modal-header h3 {
      margin: 0;
    }

    .modal-close {
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      color: #64748b;
      padding: 0;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .modal-content {
      padding: 1.5rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .modal-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 1.5rem;
    }

    @media (max-width: 768px) {
      .projects-grid {
        grid-template-columns: 1fr;
      }
      
      .form-row {
        grid-template-columns: 1fr;
      }
      
      .page-header {
        flex-direction: column;
        align-items: stretch;
      }
    }
  `]
})
export class ProjectsComponent implements OnInit {
  showAddProject = false;

  newProject = {
    name: '',
    description: '',
    startDate: '',
    endDate: '',
    priority: '',
    budget: 0
  };

  projects: Project[] = [
    {
      id: 1,
      name: 'E-commerce Platform',
      description: 'Modern online shopping platform with advanced features and seamless user experience.',
      status: 'Active',
      progress: 75,
      startDate: '2024-01-15',
      endDate: '2024-06-30',
      team: ['John Smith', 'Sarah Johnson', 'Michael Davis', 'Emily Wilson'],
      priority: 'High',
      budget: 150000
    },
    {
      id: 2,
      name: 'Mobile Banking App',
      description: 'Secure and user-friendly mobile banking solution for modern financial needs.',
      status: 'Planning',
      progress: 15,
      startDate: '2024-02-01',
      endDate: '2024-08-15',
      team: ['Robert Brown', 'Lisa Anderson'],
      priority: 'High',
      budget: 200000
    },
    {
      id: 3,
      name: 'Data Analytics Dashboard',
      description: 'Comprehensive business intelligence dashboard with real-time analytics.',
      status: 'Active',
      progress: 60,
      startDate: '2023-12-01',
      endDate: '2024-04-30',
      team: ['David Wilson', 'Emma Thompson', 'James Miller'],
      priority: 'Medium',
      budget: 100000
    },
    {
      id: 4,
      name: 'HR Management System',
      description: 'Complete human resources management solution for enterprise needs.',
      status: 'Completed',
      progress: 100,
      startDate: '2023-08-01',
      endDate: '2023-12-31',
      team: ['Jessica Davis', 'Ryan Johnson'],
      priority: 'Medium',
      budget: 80000
    },
    {
      id: 5,
      name: 'Customer Support Portal',
      description: 'Self-service customer support platform with ticketing system.',
      status: 'On Hold',
      progress: 30,
      startDate: '2024-01-01',
      endDate: '2024-05-30',
      team: ['Amanda White', 'Chris Brown', 'Nicole Taylor'],
      priority: 'Low',
      budget: 60000
    },
    {
      id: 6,
      name: 'Inventory Management',
      description: 'Advanced inventory tracking and management system for warehouses.',
      status: 'Active',
      progress: 45,
      startDate: '2024-01-20',
      endDate: '2024-07-15',
      team: ['Kevin Lee', 'Michelle Rodriguez'],
      priority: 'Medium',
      budget: 120000
    }
  ];

  ngOnInit() {
    // Component initialization
  }

  getProjectsByStatus(status: string): Project[] {
    return this.projects.filter(project => project.status === status);
  }

  getTotalBudget(): number {
    return this.projects.reduce((total, project) => total + project.budget, 0);
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n.charAt(0)).join('').toUpperCase();
  }

  editProject(project: Project) {
    console.log('Edit project:', project);
    // Implement edit functionality
  }

  addProject(event: Event) {
    event.preventDefault();
    
    if (this.newProject.name && this.newProject.description && 
        this.newProject.startDate && this.newProject.endDate && 
        this.newProject.priority && this.newProject.budget > 0) {
      
      const project: Project = {
        id: Date.now(),
        name: this.newProject.name,
        description: this.newProject.description,
        status: 'Planning',
        progress: 0,
        startDate: this.newProject.startDate,
        endDate: this.newProject.endDate,
        team: ['John Smith'], // Default team member
        priority: this.newProject.priority as 'High' | 'Medium' | 'Low',
        budget: this.newProject.budget
      };
      
      this.projects.unshift(project);
      
      // Reset form
      this.newProject = {
        name: '',
        description: '',
        startDate: '',
        endDate: '',
        priority: '',
        budget: 0
      };
      this.showAddProject = false;
    }
  }
}