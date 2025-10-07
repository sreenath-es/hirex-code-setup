import { useEffect, useState } from 'react';
import { dashboardApi } from '../api/dashboard';
import type { DashboardStats } from '../types';
import './Dashboard.css';

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardStats();
  }, []);

  const loadDashboardStats = async () => {
    try {
      setLoading(true);
      const data = await dashboardApi.getStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      DRAFT: '#6c757d',
      PENDING_APPROVAL: '#ffc107',
      APPROVED: '#28a745',
      REJECTED: '#dc3545',
      OPEN: '#17a2b8',
      CLOSED: '#6c757d',
      FILLED: '#28a745',
      CANCELLED: '#dc3545',
    };
    return colors[status] || '#6c757d';
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  if (!stats) {
    return <div className="empty-state">Failed to load dashboard data</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard Overview</h2>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Jobs</h3>
          <p className="stat-number">{stats.totalJobs}</p>
        </div>

        <div className="stat-card">
          <h3>Open Positions</h3>
          <p className="stat-number">{stats.statusCounts.OPEN || 0}</p>
        </div>

        <div className="stat-card">
          <h3>Filled Positions</h3>
          <p className="stat-number">{stats.statusCounts.FILLED || 0}</p>
        </div>

        <div className="stat-card">
          <h3>Pending Approval</h3>
          <p className="stat-number">{stats.statusCounts.PENDING_APPROVAL || 0}</p>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <h3>Jobs by Status</h3>
          <div className="status-list">
            {Object.entries(stats.statusCounts).map(([status, count]) => (
              <div key={status} className="status-item">
                <div className="status-info">
                  <span
                    className="status-dot"
                    style={{ backgroundColor: getStatusColor(status) }}
                  ></span>
                  <span className="status-name">{status.replace(/_/g, ' ')}</span>
                </div>
                <span className="status-count">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-section">
          <h3>Top Departments</h3>
          <div className="department-list">
            {stats.jobsByDepartment.map((dept) => (
              <div key={dept.department} className="department-item">
                <span className="department-name">{dept.department}</span>
                <div className="department-bar-container">
                  <div
                    className="department-bar"
                    style={{
                      width: stats.totalJobs > 0 ? `${(dept.count / stats.totalJobs) * 100}%` : '0%',
                    }}
                  ></div>
                  <span className="department-count">{dept.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-section">
          <h3>Job Types</h3>
          <div className="job-type-list">
            {stats.jobsByType.map((type) => (
              <div key={type.type} className="job-type-item">
                <span className="job-type-name">{type.type}</span>
                <span className="job-type-count">{type.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-section full-width">
          <h3>Recent Job Requisitions</h3>
          <div className="recent-jobs">
            {stats.recentJobs.map((job) => (
              <div key={job.id} className="recent-job-item">
                <div className="recent-job-info">
                  <h4>{job.title}</h4>
                  <p className="recent-job-meta">
                    {job.department} • {job.location} • {job.jobType}
                  </p>
                </div>
                <span
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(job.status) }}
                >
                  {job.status.replace(/_/g, ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
