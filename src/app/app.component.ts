import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    SidebarComponent
  ],
  template: `
    <div class="app-layout">
      <app-header class="app-header"></app-header>
      
      <div class="app-body">
        <app-sidebar class="app-sidebar"></app-sidebar>
        
        <main class="app-content">
          <div class="content-wrapper">
            <router-outlet></router-outlet>
          </div>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .app-layout {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .app-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      height: 64px;
    }

    .app-body {
      display: flex;
      margin-top: 64px;
      min-height: calc(100vh - 64px);
    }

    .app-sidebar {
      width: 260px;
      position: fixed;
      left: 0;
      top: 64px;
      height: calc(100vh - 64px);
      z-index: 999;
    }

    .app-content {
      flex: 1;
      margin-left: 260px;
      background: #f8fafc;
    }

    .content-wrapper {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    @media (max-width: 768px) {
      .app-sidebar {
        transform: translateX(-100%);
        transition: transform 0.3s ease;
      }
      
      .app-content {
        margin-left: 0;
      }
      
      .content-wrapper {
        padding: 1rem;
      }
    }
  `]
})
export class AppComponent {
  title = 'Enterprise Angular Project';
}