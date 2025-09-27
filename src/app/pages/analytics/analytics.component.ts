import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="analytics-page fade-in">
      <div class="page-header">
        <div class="header-content">
          <h1>Analytics & Insights</h1>
          <p class="page-subtitle">Track performance metrics and gain valuable insights</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary">Export Data</button>
          <button class="btn btn-primary">Generate Report</button>
        </div>
      </div>

      <!-- Key Metrics -->
      <div class="metrics-grid grid grid-4">
        <div class="card metric-card">
          <div class="metric-header">
            <div class="metric-icon revenue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="23,6 13.5,15.5 8.5,10.5 1,18"></polyline>
                <polyline points="17,6 23,6 23,12"></polyline>
              </svg>
            </div>
            <div class="metric-trend positive">
              <span>+12.5%</span>
            </div>
          </div>
          <div class="metric-content">
            <h3>$847K</h3>
            <p>Total Revenue</p>
            <div class="metric-subtitle">vs last month</div>
          </div>
        </div>

        <div class="card metric-card">
          <div class="metric-header">
            <div class="metric-icon users">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div class="metric-trend positive">
              <span>+8.2%</span>
            </div>
          </div>
          <div class="metric-content">
            <h3>2,847</h3>
            <p>Active Users</p>
            <div class="metric-subtitle">vs last month</div>
          </div>
        </div>

        <div class="card metric-card">
          <div class="metric-header">
            <div class="metric-icon conversion">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
              </svg>
            </div>
            <div class="metric-trend negative">
              <span>-2.1%</span>
            </div>
          </div>
          <div class="metric-content">
            <h3>3.2%</h3>
            <p>Conversion Rate</p>
            <div class="metric-subtitle">vs last month</div>
          </div>
        </div>

        <div class="card metric-card">
          <div class="metric-header">
            <div class="metric-icon satisfaction">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                <line x1="9" y1="9" x2="9.01" y2="9"></line>
                <line x1="15" y1="9" x2="15.01" y2="9"></line>
              </svg>
            </div>
            <div class="metric-trend positive">
              <span>+5.7%</span>
            </div>
          </div>
          <div class="metric-content">
            <h3>4.8</h3>
            <p>Customer Rating</p>
            <div class="metric-subtitle">vs last month</div>
          </div>
        </div>
      </div>

      <!-- Charts Section -->
      <div class="charts-section">
        <div class="grid grid-2">
          <!-- Performance Chart -->
          <div class="card chart-card">
            <div class="chart-header">
              <h3>Performance Overview</h3>
              <div class="chart-controls">
                <button class="btn btn-secondary btn-sm active">7 Days</button>
                <button class="btn btn-secondary btn-sm">30 Days</button>
                <button class="btn btn-secondary btn-sm">90 Days</button>
              </div>
            </div>
            <div class="chart-container">
              <div class="line-chart">
                <svg viewBox="0 0 400 200" class="chart-svg">
                  <!-- Grid lines -->
                  <defs>
                    <pattern id="grid" width="40" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 20" fill="none" stroke="#f1f5f9" stroke-width="1"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  
                  <!-- Chart line -->
                  <polyline
                    fill="none"
                    stroke="#2563eb"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    points="20,160 60,120 100,140 140,100 180,120 220,80 260,100 300,60 340,80 380,40"
                  />
                  
                  <!-- Data points -->
                  <circle cx="20" cy="160" r="4" fill="#2563eb"/>
                  <circle cx="60" cy="120" r="4" fill="#2563eb"/>
                  <circle cx="100" cy="140" r="4" fill="#2563eb"/>
                  <circle cx="140" cy="100" r="4" fill="#2563eb"/>
                  <circle cx="180" cy="120" r="4" fill="#2563eb"/>
                  <circle cx="220" cy="80" r="4" fill="#2563eb"/>
                  <circle cx="260" cy="100" r="4" fill="#2563eb"/>
                  <circle cx="300" cy="60" r="4" fill="#2563eb"/>
                  <circle cx="340" cy="80" r="4" fill="#2563eb"/>
                  <circle cx="380" cy="40" r="4" fill="#2563eb"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- Traffic Sources -->
          <div class="card chart-card">
            <div class="chart-header">
              <h3>Traffic Sources</h3>
            </div>
            <div class="traffic-sources">
              <div class="traffic-item" *ngFor="let source of trafficSources">
                <div class="traffic-info">
                  <div class="traffic-color" [style.background]="source.color"></div>
                  <div class="traffic-details">
                    <span class="traffic-name">{{ source.name }}</span>
                    <span class="traffic-percentage">{{ source.percentage }}%</span>
                  </div>
                </div>
                <div class="traffic-value">{{ source.value }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Geographic Distribution -->
        <div class="card chart-card">
          <div class="chart-header">
            <h3>Geographic Distribution</h3>
            <p class="chart-subtitle">User distribution by region</p>
          </div>
          <div class="geo-chart">
            <div class="geo-stats">
              <div class="geo-item" *ngFor="let country of topCountries">
                <div class="geo-flag">{{ country.flag }}</div>
                <div class="geo-name">{{ country.name }}</div>
                <div class="geo-bar">
                  <div class="geo-fill" [style.width.%]="country.percentage"></div>
                </div>
                <div class="geo-value">{{ country.users }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Insights Section -->
      <div class="insights-section">
        <div class="card insights-card">
          <div class="insights-header">
            <h3>Key Insights</h3>
            <span class="insights-badge">Auto-generated</span>
          </div>
          <div class="insights-content">
            <div class="insight-item" *ngFor="let insight of insights">
              <div class="insight-icon" [class]="insight.type">
                <div [innerHTML]="insight.icon"></div>
              </div>
              <div class="insight-content">
                <h4>{{ insight.title }}</h4>
                <p>{{ insight.description }}</p>
                <span class="insight-action">{{ insight.action }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .analytics-page {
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

    .header-actions {
      display: flex;
      gap: 0.75rem;
    }

    .metrics-grid {
      margin-bottom: 2rem;
    }

    .metric-card {
      padding: 1.5rem;
    }

    .metric-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1rem;
    }

    .metric-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
    }

    .metric-icon.revenue { background: linear-gradient(135deg, #2563eb, #3b82f6); }
    .metric-icon.users { background: linear-gradient(135deg, #059669, #10b981); }
    .metric-icon.conversion { background: linear-gradient(135deg, #7c3aed, #8b5cf6); }
    .metric-icon.satisfaction { background: linear-gradient(135deg, #dc2626, #ef4444); }

    .metric-trend {
      font-size: 0.875rem;
      font-weight: 600;
      padding: 0.25rem 0.5rem;
      border-radius: 6px;
    }

    .metric-trend.positive {
      background: #dcfce7;
      color: #16a34a;
    }

    .metric-trend.negative {
      background: #fee2e2;
      color: #dc2626;
    }

    .metric-content h3 {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 0.25rem;
      color: #1e293b;
    }

    .metric-content p {
      color: #64748b;
      margin-bottom: 0.25rem;
      font-weight: 500;
    }

    .metric-subtitle {
      color: #9ca3af;
      font-size: 0.8rem;
    }

    .charts-section {
      margin-bottom: 2rem;
    }

    .chart-card {
      padding: 1.5rem;
    }

    .chart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .chart-header h3 {
      margin: 0;
      color: #1e293b;
    }

    .chart-subtitle {
      color: #64748b;
      font-size: 0.875rem;
      margin: 0;
    }

    .chart-controls {
      display: flex;
      gap: 0.5rem;
    }

    .chart-controls .btn {
      padding: 0.375rem 0.75rem;
      font-size: 0.8rem;
    }

    .chart-controls .btn.active {
      background: #2563eb;
      color: white;
    }

    .chart-container {
      height: 250px;
    }

    .line-chart {
      height: 100%;
    }

    .chart-svg {
      width: 100%;
      height: 100%;
    }

    .traffic-sources {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .traffic-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      background: #f8fafc;
      border-radius: 8px;
    }

    .traffic-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .traffic-color {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }

    .traffic-details {
      display: flex;
      flex-direction: column;
    }

    .traffic-name {
      font-weight: 500;
      color: #1e293b;
    }

    .traffic-percentage {
      font-size: 0.875rem;
      color: #64748b;
    }

    .traffic-value {
      font-weight: 600;
      color: #1e293b;
    }

    .geo-chart {
      padding: 1rem 0;
    }

    .geo-stats {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .geo-item {
      display: grid;
      grid-template-columns: 2rem 1fr 2fr 3rem;
      gap: 1rem;
      align-items: center;
    }

    .geo-flag {
      font-size: 1.25rem;
    }

    .geo-name {
      font-weight: 500;
      color: #1e293b;
    }

    .geo-bar {
      height: 8px;
      background: #f1f5f9;
      border-radius: 4px;
      overflow: hidden;
    }

    .geo-fill {
      height: 100%;
      background: linear-gradient(90deg, #2563eb, #3b82f6);
      border-radius: 4px;
      transition: width 0.8s ease;
    }

    .geo-value {
      font-weight: 600;
      color: #1e293b;
      text-align: right;
    }

    .insights-section {
      margin-bottom: 2rem;
    }

    .insights-card {
      padding: 1.5rem;
    }

    .insights-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .insights-header h3 {
      margin: 0;
    }

    .insights-badge {
      background: #eff6ff;
      color: #2563eb;
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 500;
    }

    .insights-content {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .insight-item {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      padding: 1.5rem;
      background: #f8fafc;
      border-radius: 12px;
      border-left: 4px solid #2563eb;
    }

    .insight-icon {
      width: 40px;
      height: 40px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      flex-shrink: 0;
    }

    .insight-icon.positive { background: #059669; }
    .insight-icon.warning { background: #d97706; }
    .insight-icon.negative { background: #dc2626; }

    .insight-content h4 {
      margin: 0 0 0.5rem 0;
      color: #1e293b;
    }

    .insight-content p {
      margin: 0 0 0.5rem 0;
      color: #64748b;
      line-height: 1.5;
    }

    .insight-action {
      color: #2563eb;
      font-weight: 500;
      font-size: 0.875rem;
    }

    @media (max-width: 768px) {
      .charts-section .grid {
        grid-template-columns: 1fr;
      }
      
      .page-header {
        flex-direction: column;
        align-items: stretch;
      }
      
      .chart-header {
        flex-direction: column;
        align-items: stretch;
      }
      
      .geo-item {
        grid-template-columns: 2rem 1fr 4rem;
        gap: 0.75rem;
      }
      
      .geo-bar {
        grid-column: 1 / -1;
        margin-top: 0.5rem;
      }
    }
  `]
})
export class AnalyticsComponent implements OnInit {
  trafficSources = [
    { name: 'Organic Search', percentage: 42, value: '1,847', color: '#2563eb' },
    { name: 'Direct', percentage: 28, value: '1,245', color: '#059669' },
    { name: 'Social Media', percentage: 18, value: '827', color: '#7c3aed' },
    { name: 'Referral', percentage: 8, value: '365', color: '#dc2626' },
    { name: 'Email', percentage: 4, value: '187', color: '#d97706' }
  ];

  topCountries = [
    { name: 'United States', flag: '🇺🇸', users: '1,234', percentage: 85 },
    { name: 'Canada', flag: '🇨🇦', users: '567', percentage: 60 },
    { name: 'United Kingdom', flag: '🇬🇧', users: '432', percentage: 45 },
    { name: 'Germany', flag: '🇩🇪', users: '298', percentage: 35 },
    { name: 'Australia', flag: '🇦🇺', users: '234', percentage: 25 }
  ];

  insights = [
    {
      title: 'Strong User Growth',
      description: 'User engagement has increased by 23% this month, indicating successful marketing campaigns.',
      action: 'Continue current strategy',
      type: 'positive',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23,6 13.5,15.5 8.5,10.5 1,18"></polyline><polyline points="17,6 23,6 23,12"></polyline></svg>'
    },
    {
      title: 'Conversion Rate Decline',
      description: 'Conversion rate has dropped by 2.1%. Consider optimizing landing pages and checkout flow.',
      action: 'Review conversion funnel',
      type: 'warning',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>'
    },
    {
      title: 'High Customer Satisfaction',
      description: 'Customer rating has improved to 4.8/5, showing excellent service quality and user experience.',
      action: 'Maintain quality standards',
      type: 'positive',
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>'
    }
  ];

  ngOnInit() {
    // Component initialization
  }
}