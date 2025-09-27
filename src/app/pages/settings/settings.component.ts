import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="settings-page fade-in">
      <div class="page-header">
        <div class="header-content">
          <h1>Settings</h1>
          <p class="page-subtitle">Manage your account and application preferences</p>
        </div>
      </div>

      <div class="settings-content">
        <div class="settings-nav">
          <div class="nav-item" 
               [class.active]="activeTab === 'profile'"
               (click)="activeTab = 'profile'">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            Profile
          </div>
          <div class="nav-item"
               [class.active]="activeTab === 'notifications'"
               (click)="activeTab = 'notifications'">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            Notifications
          </div>
          <div class="nav-item"
               [class.active]="activeTab === 'security'"
               (click)="activeTab = 'security'">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <circle cx="12" cy="16" r="1"></circle>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            Security
          </div>
        </div>

        <div class="settings-panel">
          <!-- Profile Settings -->
          <div class="card settings-card" *ngIf="activeTab === 'profile'">
            <div class="card-header">
              <h3>Profile Information</h3>
              <p>Update your personal information and preferences</p>
            </div>
            
            <form class="settings-form">
              <div class="form-section">
                <div class="profile-avatar">
                  <img src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&dpr=1" 
                       alt="Profile" class="avatar-image">
                  <button type="button" class="btn btn-secondary btn-sm">Change Avatar</button>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">First Name</label>
                  <input type="text" class="form-control" value="John" [(ngModel)]="profile.firstName" name="firstName">
                </div>
                <div class="form-group">
                  <label class="form-label">Last Name</label>
                  <input type="text" class="form-control" value="Doe" [(ngModel)]="profile.lastName" name="lastName">
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">Email Address</label>
                <input type="email" class="form-control" value="john.doe@company.com" [(ngModel)]="profile.email" name="email">
              </div>

              <div class="form-group">
                <label class="form-label">Phone Number</label>
                <input type="tel" class="form-control" value="+1 (555) 123-4567" [(ngModel)]="profile.phone" name="phone">
              </div>

              <div class="form-group">
                <label class="form-label">Bio</label>
                <textarea class="form-control" rows="4" [(ngModel)]="profile.bio" name="bio" 
                          placeholder="Tell us about yourself...">Senior Full-Stack Developer with 8+ years of experience in building scalable web applications.</textarea>
              </div>

              <div class="form-actions">
                <button type="button" class="btn btn-secondary">Cancel</button>
                <button type="submit" class="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>

          <!-- Notifications Settings -->
          <div class="card settings-card" *ngIf="activeTab === 'notifications'">
            <div class="card-header">
              <h3>Notification Preferences</h3>
              <p>Choose how you want to be notified</p>
            </div>

            <div class="notifications-settings">
              <div class="notification-group">
                <h4>Email Notifications</h4>
                <div class="notification-items">
                  <div class="notification-item" *ngFor="let item of emailNotifications">
                    <div class="notification-info">
                      <span class="notification-title">{{ item.title }}</span>
                      <span class="notification-desc">{{ item.description }}</span>
                    </div>
                    <label class="toggle">
                      <input type="checkbox" [checked]="item.enabled" (change)="item.enabled = !item.enabled">
                      <span class="toggle-slider"></span>
                    </label>
                  </div>
                </div>
              </div>

              <div class="notification-group">
                <h4>Push Notifications</h4>
                <div class="notification-items">
                  <div class="notification-item" *ngFor="let item of pushNotifications">
                    <div class="notification-info">
                      <span class="notification-title">{{ item.title }}</span>
                      <span class="notification-desc">{{ item.description }}</span>
                    </div>
                    <label class="toggle">
                      <input type="checkbox" [checked]="item.enabled" (change)="item.enabled = !item.enabled">
                      <span class="toggle-slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Security Settings -->
          <div class="card settings-card" *ngIf="activeTab === 'security'">
            <div class="card-header">
              <h3>Security Settings</h3>
              <p>Manage your account security and privacy</p>
            </div>

            <div class="security-settings">
              <div class="security-section">
                <h4>Password</h4>
                <p class="security-desc">Keep your account secure with a strong password</p>
                <button class="btn btn-secondary">Change Password</button>
              </div>

              <div class="security-section">
                <h4>Two-Factor Authentication</h4>
                <p class="security-desc">Add an extra layer of security to your account</p>
                <div class="security-status">
                  <span class="status-badge status-inactive">Disabled</span>
                  <button class="btn btn-primary">Enable 2FA</button>
                </div>
              </div>

              <div class="security-section">
                <h4>Login Sessions</h4>
                <p class="security-desc">Manage your active sessions across devices</p>
                <div class="session-list">
                  <div class="session-item" *ngFor="let session of loginSessions">
                    <div class="session-info">
                      <div class="session-device">{{ session.device }}</div>
                      <div class="session-location">{{ session.location }}</div>
                      <div class="session-time">{{ session.lastActive }}</div>
                    </div>
                    <button class="btn btn-secondary btn-sm" *ngIf="!session.current">Revoke</button>
                    <span class="current-badge" *ngIf="session.current">Current</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .settings-page {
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

    .settings-content {
      display: grid;
      grid-template-columns: 250px 1fr;
      gap: 2rem;
    }

    .settings-nav {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.875rem 1rem;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
      color: #64748b;
      font-weight: 500;
    }

    .nav-item:hover {
      background: #f8fafc;
      color: #2563eb;
    }

    .nav-item.active {
      background: #eff6ff;
      color: #2563eb;
    }

    .settings-card {
      padding: 1.5rem;
    }

    .card-header {
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid #e5e7eb;
    }

    .card-header h3 {
      margin: 0 0 0.5rem 0;
      color: #1e293b;
    }

    .card-header p {
      color: #64748b;
      margin: 0;
    }

    .settings-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-section {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .profile-avatar {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .avatar-image {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      object-fit: cover;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid #e5e7eb;
    }

    .notifications-settings,
    .security-settings {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .notification-group,
    .security-section {
      padding-bottom: 1.5rem;
      border-bottom: 1px solid #f1f5f9;
    }

    .notification-group:last-child,
    .security-section:last-child {
      border-bottom: none;
    }

    .notification-group h4,
    .security-section h4 {
      margin: 0 0 1rem 0;
      color: #1e293b;
    }

    .security-desc {
      color: #64748b;
      margin: 0 0 1rem 0;
    }

    .notification-items {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .notification-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      background: #f8fafc;
      border-radius: 8px;
    }

    .notification-info {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .notification-title {
      font-weight: 500;
      color: #1e293b;
    }

    .notification-desc {
      font-size: 0.875rem;
      color: #64748b;
    }

    .toggle {
      position: relative;
      display: inline-block;
      width: 44px;
      height: 24px;
    }

    .toggle input {
      opacity: 0;
      width: 0;
      height: 0;
    }

    .toggle-slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: #cbd5e1;
      border-radius: 24px;
      transition: 0.2s;
    }

    .toggle-slider:before {
      position: absolute;
      content: "";
      height: 20px;
      width: 20px;
      left: 2px;
      bottom: 2px;
      background: white;
      border-radius: 50%;
      transition: 0.2s;
    }

    .toggle input:checked + .toggle-slider {
      background: #2563eb;
    }

    .toggle input:checked + .toggle-slider:before {
      transform: translateX(20px);
    }

    .security-status {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .session-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-top: 1rem;
    }

    .session-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      background: #f8fafc;
      border-radius: 8px;
    }

    .session-info {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .session-device {
      font-weight: 500;
      color: #1e293b;
    }

    .session-location,
    .session-time {
      font-size: 0.875rem;
      color: #64748b;
    }

    .current-badge {
      background: #dcfce7;
      color: #16a34a;
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 500;
    }

    @media (max-width: 768px) {
      .settings-content {
        grid-template-columns: 1fr;
        gap: 1rem;
      }
      
      .settings-nav {
        flex-direction: row;
        overflow-x: auto;
        padding: 0 0 1rem 0;
      }
      
      .nav-item {
        white-space: nowrap;
        flex-shrink: 0;
      }
      
      .form-row {
        grid-template-columns: 1fr;
      }
      
      .profile-avatar {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `]
})
export class SettingsComponent {
  activeTab: 'profile' | 'notifications' | 'security' = 'profile';

  profile = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@company.com',
    phone: '+1 (555) 123-4567',
    bio: 'Senior Full-Stack Developer with 8+ years of experience in building scalable web applications.'
  };

  emailNotifications = [
    { title: 'Project Updates', description: 'Receive notifications about project changes', enabled: true },
    { title: 'Team Invitations', description: 'Get notified when you\'re added to a team', enabled: true },
    { title: 'Weekly Reports', description: 'Receive weekly performance reports', enabled: false },
    { title: 'Marketing Updates', description: 'Product updates and company news', enabled: false }
  ];

  pushNotifications = [
    { title: 'New Messages', description: 'Instant notifications for new messages', enabled: true },
    { title: 'Task Assignments', description: 'Get notified when tasks are assigned to you', enabled: true },
    { title: 'System Alerts', description: 'Important system notifications', enabled: true },
    { title: 'Mobile Reminders', description: 'Reminder notifications on mobile', enabled: false }
  ];

  loginSessions = [
    {
      device: 'MacBook Pro - Chrome',
      location: 'New York, NY',
      lastActive: '2 minutes ago',
      current: true
    },
    {
      device: 'iPhone - Safari',
      location: 'New York, NY',
      lastActive: '1 hour ago',
      current: false
    },
    {
      device: 'Windows - Edge',
      location: 'Boston, MA',
      lastActive: '3 days ago',
      current: false
    }
  ];
}