import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import JobCard from '../components/JobCard';
import CandidateProfile from '../components/CandidateProfile';
import { Bookmark, Send, User } from 'lucide-react';
import '../styles/Dashboard.css';

const CandidateDashboard = () => {
  const { user } = useAuth();
  const { jobs, savedJobs, appliedJobs } = useJobs();
  const [activeTab, setActiveTab] = useState('saved'); // 'saved', 'applied', 'profile'

  if (!user || user.role !== 'candidate') {
    return <Navigate to="/login" />;
  }

  const mySavedJobs = jobs.filter(job => savedJobs.includes(job.id));
  const myAppliedJobs = jobs.filter(job => appliedJobs.includes(job.id));

  return (
    <div className="dashboard-page animate-fade-in">
      <div className="dashboard-header bg-light">
        <div className="container">
          <h1>Candidate Dashboard</h1>
          <p>Welcome back, {user.name}!</p>
        </div>
      </div>

      <div className="container dashboard-layout">
        <aside className="dashboard-sidebar">
          <button 
            className={`tab-btn ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => setActiveTab('saved')}
          >
            <Bookmark size={18} /> Saved Jobs
          </button>
          <button 
            className={`tab-btn ${activeTab === 'applied' ? 'active' : ''}`}
            onClick={() => setActiveTab('applied')}
          >
            <Send size={18} /> Applied Jobs
          </button>
          <button 
            className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <User size={18} /> My Profile
          </button>
        </aside>

        <main className="dashboard-content">
          {activeTab === 'saved' && (
            <div className="dashboard-section">
              <h2>Saved Jobs ({mySavedJobs.length})</h2>
              {mySavedJobs.length > 0 ? (
                <div className="jobs-list-grid mt-2">
                  {mySavedJobs.map(job => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>You haven't saved any jobs yet.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'applied' && (
            <div className="dashboard-section">
              <h2>Applied Jobs ({myAppliedJobs.length})</h2>
              {myAppliedJobs.length > 0 ? (
                <div className="jobs-list-grid mt-2">
                  {myAppliedJobs.map(job => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>You haven't applied to any jobs yet.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <CandidateProfile />
          )}
        </main>
      </div>
    </div>
  );
};

export default CandidateDashboard;
