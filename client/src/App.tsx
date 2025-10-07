import { useState, useEffect } from 'react';
import './App.css';
import { Dashboard } from './components/Dashboard';
import { JobRequisitionForm } from './components/JobRequisitionForm';
import { JobRequisitionList } from './components/JobRequisitionList';
import { jobRequisitionsApi } from './api/jobRequisitions';
import type { JobRequisition, CreateJobRequisitionData } from './types';

type View = 'dashboard' | 'jobs';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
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

  const renderContent = () => {
    if (currentView === 'dashboard') {
      return <Dashboard />;
    }

    if (showForm) {
      return (
        <JobRequisitionForm
          onSubmit={handleCreateJobRequisition}
          onCancel={() => setShowForm(false)}
        />
      );
    }

    if (loading) {
      return <div className="loading">Loading job requisitions...</div>;
    }

    return (
      <JobRequisitionList
        jobRequisitions={jobRequisitions}
        onDelete={handleDeleteJobRequisition}
      />
    );
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>HireX - Job Requisitions Portal</h1>
        <div className="header-actions">
          <nav className="nav-tabs">
            <button
              className={`nav-tab ${currentView === 'dashboard' ? 'active' : ''}`}
              onClick={() => {
                setCurrentView('dashboard');
                setShowForm(false);
              }}
            >
              Dashboard
            </button>
            <button
              className={`nav-tab ${currentView === 'jobs' ? 'active' : ''}`}
              onClick={() => {
                setCurrentView('jobs');
                setShowForm(false);
              }}
            >
              Job Requisitions
            </button>
          </nav>
          {currentView === 'jobs' && !showForm && (
            <button onClick={() => setShowForm(true)} className="btn-primary">
              + New Job Requisition
            </button>
          )}
        </div>
      </header>

      <main className="app-main">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
