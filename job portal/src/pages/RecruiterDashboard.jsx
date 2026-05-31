import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { Briefcase, Plus, Trash2, Edit2 } from 'lucide-react';
import '../styles/Dashboard.css';

const RecruiterDashboard = () => {
  const { user } = useAuth();
  const { jobs, addJob, deleteJob } = useJobs();
  const [activeTab, setActiveTab] = useState('manage'); // 'manage', 'post'

  // Form state for posting job
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const [type, setType] = useState('Full-time');
  const [experience, setExperience] = useState('Mid-Level');
  const [category, setCategory] = useState('Engineering');
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState('');

  if (!user || user.role !== 'recruiter') {
    return <Navigate to="/login" />;
  }

  // Simplified logic: show all mock jobs for the recruiter for demo purposes.
  // In a real app, we'd filter jobs by company ID or recruiter ID.
  const myPostedJobs = jobs;

  const handlePostJob = (e) => {
    e.preventDefault();
    const newJob = {
      title,
      company: user.name + " Corp", // Mock company name
      location,
      salary,
      type,
      experience,
      category,
      description,
      skills: skills.split(',').map(s => s.trim()),
      postedAt: "Just now"
    };
    addJob(newJob);
    alert("Job posted successfully!");
    setActiveTab('manage');
    
    // Reset form
    setTitle('');
    setLocation('');
    setSalary('');
    setDescription('');
    setSkills('');
  };

  return (
    <div className="dashboard-page animate-fade-in">
      <div className="dashboard-header bg-light">
        <div className="container">
          <h1>Recruiter Dashboard</h1>
          <p>Manage your job postings and applicants</p>
        </div>
      </div>

      <div className="container dashboard-layout">
        <aside className="dashboard-sidebar">
          <button 
            className={`tab-btn ${activeTab === 'manage' ? 'active' : ''}`}
            onClick={() => setActiveTab('manage')}
          >
            <Briefcase size={18} /> Manage Jobs
          </button>
          <button 
            className={`tab-btn ${activeTab === 'post' ? 'active' : ''}`}
            onClick={() => setActiveTab('post')}
          >
            <Plus size={18} /> Post a New Job
          </button>
        </aside>

        <main className="dashboard-content">
          {activeTab === 'manage' && (
            <div className="dashboard-section">
              <h2>My Posted Jobs</h2>
              <div className="posted-jobs-list mt-2">
                {myPostedJobs.map(job => (
                  <div key={job.id} className="manage-job-card">
                    <div className="manage-job-info">
                      <h3>{job.title}</h3>
                      <p>{job.location} • {job.type}</p>
                    </div>
                    <div className="manage-job-actions">
                      <button className="icon-btn edit-btn" title="Edit">
                        <Edit2 size={18} />
                      </button>
                      <button 
                        className="icon-btn delete-btn" 
                        title="Delete"
                        onClick={() => deleteJob(job.id)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'post' && (
            <div className="dashboard-section profile-section">
              <h2>Post a New Job</h2>
              <form className="profile-form mt-2" onSubmit={handlePostJob}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Job Title</label>
                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input type="text" value={location} onChange={e => setLocation(e.target.value)} required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Salary (e.g. ₹8 LPA - ₹12 LPA)</label>
                    <input type="text" value={salary} onChange={e => setSalary(e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label>Job Type</label>
                    <select value={type} onChange={e => setType(e.target.value)}>
                      <option>Full-time</option>
                      <option>Part-time</option>
                      <option>Contract</option>
                      <option>Remote</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Category</label>
                    <select value={category} onChange={e => setCategory(e.target.value)}>
                      <option>Engineering</option>
                      <option>Design</option>
                      <option>Management</option>
                      <option>Data</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Experience Level</label>
                    <select value={experience} onChange={e => setExperience(e.target.value)}>
                      <option>Entry-Level</option>
                      <option>Mid-Level</option>
                      <option>Senior</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Skills (comma separated)</label>
                  <input type="text" value={skills} onChange={e => setSkills(e.target.value)} required placeholder="React, Node.js, CSS" />
                </div>

                <div className="form-group">
                  <label>Job Description</label>
                  <textarea 
                    rows="5" 
                    value={description} 
                    onChange={e => setDescription(e.target.value)}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary mt-2">Post Job</button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default RecruiterDashboard;
