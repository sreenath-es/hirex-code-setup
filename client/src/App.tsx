import { useState, useEffect } from 'react';
import './App.css';
import { JobRequisitionForm } from './components/JobRequisitionForm';
import { JobRequisitionList } from './components/JobRequisitionList';
import { jobRequisitionsApi } from './api/jobRequisitions';
import type { JobRequisition, CreateJobRequisitionData } from './types';

function App() {
  const [jobRequisitions, setJobRequisitions] = useState<JobRequisition[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadJobRequisitions();
  }, []);

  const loadJobRequisitions = async () => {
    try {
      setLoading(true);
      const data = await jobRequisitionsApi.getAll();
      setJobRequisitions(data);
    } catch (error) {
      console.error('Failed to load job requisitions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateJobRequisition = async (data: CreateJobRequisitionData) => {
    try {
      await jobRequisitionsApi.create(data);
      await loadJobRequisitions();
      setShowForm(false);
    } catch (error) {
      console.error('Failed to create job requisition:', error);
    }
  };

  const handleDeleteJobRequisition = async (id: string) => {
    if (confirm('Are you sure you want to delete this job requisition?')) {
      try {
        await jobRequisitionsApi.delete(id);
        await loadJobRequisitions();
      } catch (error) {
        console.error('Failed to delete job requisition:', error);
      }
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>HireX - Job Requisitions Portal</h1>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-primary">
            + New Job Requisition
          </button>
        )}
      </header>

      <main className="app-main">
        {showForm ? (
          <JobRequisitionForm
            onSubmit={handleCreateJobRequisition}
            onCancel={() => setShowForm(false)}
          />
        ) : loading ? (
          <div className="loading">Loading job requisitions...</div>
        ) : (
          <JobRequisitionList
            jobRequisitions={jobRequisitions}
            onDelete={handleDeleteJobRequisition}
          />
        )}
      </main>
    </div>
  );
}

export default App;
