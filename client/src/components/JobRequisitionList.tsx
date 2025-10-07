import type { JobRequisition } from '../types';

interface JobRequisitionListProps {
  jobRequisitions: JobRequisition[];
  onDelete: (id: string) => void;
}

export function JobRequisitionList({ jobRequisitions, onDelete }: JobRequisitionListProps) {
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

  if (jobRequisitions.length === 0) {
    return (
      <div className="empty-state">
        <h3>No job requisitions yet</h3>
        <p>Create your first job requisition to get started.</p>
      </div>
    );
  }

  return (
    <div className="job-list">
      {jobRequisitions.map((job) => (
        <div key={job.id} className="job-card">
          <div className="job-header">
            <div>
              <h3>{job.title}</h3>
              <p className="job-meta">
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

          <p className="job-description">{job.description}</p>

          <div className="job-details">
            <div className="detail-item">
              <strong>Requirements:</strong>
              <p>{job.requirements}</p>
            </div>
            {job.salaryRange && (
              <div className="detail-item">
                <strong>Salary Range:</strong>
                <p>{job.salaryRange}</p>
              </div>
            )}
          </div>

          <div className="job-footer">
            <span className="created-by">
              Created by {job.createdBy.name} on {new Date(job.createdAt).toLocaleDateString()}
            </span>
            <button 
              onClick={() => onDelete(job.id)} 
              className="btn-delete"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
