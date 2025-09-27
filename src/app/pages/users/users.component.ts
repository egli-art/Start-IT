import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive' | 'Pending';
  avatar: string;
  joinDate: string;
  department: string;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="users-page fade-in">
      <div class="page-header">
        <div class="header-content">
          <h1>User Management</h1>
          <p class="page-subtitle">Manage user accounts, roles, and permissions</p>
        </div>
        <button class="btn btn-primary" (click)="showAddUser = true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add User
        </button>
      </div>

      <!-- Filters and Search -->
      <div class="card filters-card">
        <div class="filters-content">
          <div class="search-group">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="M21 21l-4.35-4.35"></path>
            </svg>
            <input type="text" 
                   class="form-control search-input" 
                   placeholder="Search users..."
                   [(ngModel)]="searchTerm"
                   (input)="filterUsers()">
          </div>

          <div class="filter-controls">
            <select class="form-control" [(ngModel)]="statusFilter" (change)="filterUsers()">
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Pending">Pending</option>
            </select>

            <select class="form-control" [(ngModel)]="roleFilter" (change)="filterUsers()">
              <option value="">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
              <option value="Developer">Developer</option>
              <option value="Designer">Designer</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Users Table -->
      <div class="card users-table-card">
        <div class="table-header">
          <h3>Users ({{ filteredUsers.length }})</h3>
          <div class="table-actions">
            <button class="btn btn-secondary btn-sm">Export</button>
            <button class="btn btn-secondary btn-sm">Import</button>
          </div>
        </div>

        <div class="table-container">
          <table class="users-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
                <th>Join Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let user of filteredUsers" class="user-row">
                <td>
                  <div class="user-info">
                    <img [src]="user.avatar" [alt]="user.name" class="user-avatar">
                    <div class="user-details">
                      <div class="user-name">{{ user.name }}</div>
                      <div class="user-email">{{ user.email }}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="role-badge">{{ user.role }}</span>
                </td>
                <td>{{ user.department }}</td>
                <td>
                  <span class="status-badge" [class]="'status-' + user.status.toLowerCase()">
                    {{ user.status }}
                  </span>
                </td>
                <td>{{ user.joinDate }}</td>
                <td>
                  <div class="action-buttons">
                    <button class="action-btn edit-btn" (click)="editUser(user)">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                      </svg>
                    </button>
                    <button class="action-btn delete-btn" (click)="deleteUser(user.id)">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3,6 5,6 21,6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="table-pagination">
          <div class="pagination-info">
            Showing {{ filteredUsers.length }} of {{ users.length }} users
          </div>
          <div class="pagination-controls">
            <button class="btn btn-secondary btn-sm">Previous</button>
            <span class="page-info">1 of 1</span>
            <button class="btn btn-secondary btn-sm">Next</button>
          </div>
        </div>
      </div>

      <!-- Add User Modal -->
      <div class="modal-overlay" *ngIf="showAddUser" (click)="showAddUser = false">
        <div class="modal" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>Add New User</h3>
            <button class="modal-close" (click)="showAddUser = false">×</button>
          </div>
          <div class="modal-content">
            <form (submit)="addUser($event)">
              <div class="form-group">
                <label class="form-label">Name</label>
                <input type="text" class="form-control" [(ngModel)]="newUser.name" name="name" required>
              </div>
              
              <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" [(ngModel)]="newUser.email" name="email" required>
              </div>
              
              <div class="form-group">
                <label class="form-label">Role</label>
                <select class="form-control" [(ngModel)]="newUser.role" name="role" required>
                  <option value="">Select Role</option>
                  <option value="Admin">Admin</option>
                  <option value="Manager">Manager</option>
                  <option value="Developer">Developer</option>
                  <option value="Designer">Designer</option>
                </select>
              </div>
              
              <div class="form-group">
                <label class="form-label">Department</label>
                <input type="text" class="form-control" [(ngModel)]="newUser.department" name="department" required>
              </div>
              
              <div class="modal-actions">
                <button type="button" class="btn btn-secondary" (click)="showAddUser = false">Cancel</button>
                <button type="submit" class="btn btn-primary">Add User</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .users-page {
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

    .filters-card {
      margin-bottom: 1.5rem;
    }

    .filters-content {
      display: flex;
      gap: 1rem;
      align-items: center;
      flex-wrap: wrap;
    }

    .search-group {
      position: relative;
      flex: 1;
      min-width: 300px;
    }

    .search-group svg {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: #64748b;
    }

    .search-input {
      padding-left: 3rem;
    }

    .filter-controls {
      display: flex;
      gap: 1rem;
    }

    .filter-controls select {
      min-width: 140px;
    }

    .users-table-card {
      overflow: hidden;
    }

    .table-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid #e5e7eb;
    }

    .table-header h3 {
      margin: 0;
    }

    .table-actions {
      display: flex;
      gap: 0.5rem;
    }

    .table-container {
      overflow-x: auto;
    }

    .users-table {
      width: 100%;
      border-collapse: collapse;
    }

    .users-table th {
      text-align: left;
      padding: 1rem;
      font-weight: 600;
      color: #374151;
      border-bottom: 2px solid #e5e7eb;
      white-space: nowrap;
    }

    .users-table td {
      padding: 1rem;
      border-bottom: 1px solid #f3f4f6;
      vertical-align: middle;
    }

    .user-row:hover {
      background: #f8fafc;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .user-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
    }

    .user-name {
      font-weight: 600;
      color: #1e293b;
    }

    .user-email {
      color: #64748b;
      font-size: 0.875rem;
    }

    .role-badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      background: #eff6ff;
      color: #2563eb;
      border-radius: 9999px;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .action-buttons {
      display: flex;
      gap: 0.5rem;
    }

    .action-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .edit-btn {
      background: #eff6ff;
      color: #2563eb;
    }

    .edit-btn:hover {
      background: #dbeafe;
    }

    .delete-btn {
      background: #fef2f2;
      color: #dc2626;
    }

    .delete-btn:hover {
      background: #fee2e2;
    }

    .table-pagination {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 1.5rem;
      padding-top: 1rem;
      border-top: 1px solid #e5e7eb;
    }

    .pagination-info {
      color: #64748b;
    }

    .pagination-controls {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .page-info {
      color: #64748b;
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
      max-width: 500px;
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

    .modal-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 1.5rem;
    }

    @media (max-width: 768px) {
      .filters-content {
        flex-direction: column;
        align-items: stretch;
      }
      
      .search-group {
        min-width: auto;
      }
      
      .filter-controls {
        flex-wrap: wrap;
      }
      
      .page-header {
        flex-direction: column;
        align-items: stretch;
      }
      
      .table-pagination {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }
    }
  `]
})
export class UsersComponent implements OnInit {
  searchTerm = '';
  statusFilter = '';
  roleFilter = '';
  showAddUser = false;

  newUser = {
    name: '',
    email: '',
    role: '',
    department: ''
  };

  users: User[] = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@company.com',
      role: 'Admin',
      status: 'Active',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
      joinDate: '2023-01-15',
      department: 'IT'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@company.com',
      role: 'Manager',
      status: 'Active',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
      joinDate: '2023-02-20',
      department: 'Marketing'
    },
    {
      id: 3,
      name: 'Michael Davis',
      email: 'michael.davis@company.com',
      role: 'Developer',
      status: 'Active',
      avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
      joinDate: '2023-03-10',
      department: 'Development'
    },
    {
      id: 4,
      name: 'Emily Wilson',
      email: 'emily.wilson@company.com',
      role: 'Designer',
      status: 'Pending',
      avatar: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
      joinDate: '2023-04-05',
      department: 'Design'
    },
    {
      id: 5,
      name: 'Robert Brown',
      email: 'robert.brown@company.com',
      role: 'Manager',
      status: 'Inactive',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
      joinDate: '2022-12-01',
      department: 'Sales'
    }
  ];

  filteredUsers: User[] = [];

  ngOnInit() {
    this.filteredUsers = [...this.users];
  }

  filterUsers() {
    this.filteredUsers = this.users.filter(user => {
      const matchesSearch = !this.searchTerm || 
        user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesStatus = !this.statusFilter || user.status === this.statusFilter;
      const matchesRole = !this.roleFilter || user.role === this.roleFilter;
      
      return matchesSearch && matchesStatus && matchesRole;
    });
  }

  editUser(user: User) {
    console.log('Edit user:', user);
    // Implement edit functionality
  }

  deleteUser(userId: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.users = this.users.filter(user => user.id !== userId);
      this.filterUsers();
    }
  }

  addUser(event: Event) {
    event.preventDefault();
    
    if (this.newUser.name && this.newUser.email && this.newUser.role && this.newUser.department) {
      const user: User = {
        id: Date.now(),
        name: this.newUser.name,
        email: this.newUser.email,
        role: this.newUser.role,
        status: 'Pending',
        avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&dpr=1',
        joinDate: new Date().toISOString().split('T')[0],
        department: this.newUser.department
      };
      
      this.users.unshift(user);
      this.filterUsers();
      
      // Reset form
      this.newUser = { name: '', email: '', role: '', department: '' };
      this.showAddUser = false;
    }
  }
}