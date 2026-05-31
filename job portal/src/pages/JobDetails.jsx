import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, IndianRupee, Clock, Briefcase, Bookmark, BookmarkCheck, ArrowLeft, Building } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import '../styles/JobDetails.css';

const JobDetails = () => {
  const { id } = useParams();
  const { jobs, savedJobs, appliedJobs, saveJob, unsaveJob, applyJob } = useJobs();
  const { user } = useAuth();
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);  
  const job = jobs.find(j => j.id === parseInt(id));

  if (!job) {
    return (
      <div className="container text-center section-padding">
        <h2>Job not found</h2>
        <Link to="/jobs" className="btn btn-primary mt-2">Back to Jobs</Link>
      </div>
    );
  }

  const isSaved = savedJobs.includes(job.id);
  const isApplied = appliedJobs.includes(job.id);

  const handleSave = () => {
    if (!user) {
      alert("Please login to save jobs");
      return;
    }
    if (isSaved) {
      unsaveJob(job.id);
    } else {
      saveJob(job.id);
    }
  };

  const handleApplyClick = () => {
    if (!user) {
      alert("Please login to apply for jobs");
      return;
    }
    if (!isApplied) {
      setIsApplyModalOpen(true);
    }
  };

  const handleApplicationSubmit = (e) => {
    e.preventDefault();
    applyJob(job.id);
    setIsApplyModalOpen(false);
    alert("Application submitted successfully!");
  };

  return (
    <div className="job-details-page animate-fade-in">
      <div className="job-details-header">
        <div className="container">
          <Link to="/jobs" className="back-link">
            <ArrowLeft size={16} /> Back to jobs
          </Link>
          
          <div className="header-content">
            <div className="header-main">
              <div className="company-logo-large">
                {job.company.charAt(0)}
              </div>
              <div className="header-info">
                <h1>{job.title}</h1>
                <div className="header-meta">
                  <span className="meta-item"><Building size={16} /> {job.company}</span>
                  <span className="meta-item"><MapPin size={16} /> {job.location}</span>
                  <span className="meta-item"><Clock size={16} /> {job.postedAt}</span>
                </div>
                <div className="job-tags mt-1">
                  <span className="tag type-tag">{job.type}</span>
                  <span className="tag level-tag">{job.experience}</span>
                  <span className="tag" style={{background: '#F3E8FF', color: '#7E22CE'}}>{job.category}</span>
                </div>
              </div>
            </div>
            <div className="header-actions">
              <button 
                className="btn btn-outline save-btn-large" 
                onClick={handleSave}
              >
                {isSaved ? <BookmarkCheck className="saved-icon" size={20} /> : <Bookmark size={20} />}
                {isSaved ? 'Saved' : 'Save Job'}
              </button>
              <button 
                className={`btn btn-primary apply-btn-large ${isApplied ? 'applied' : ''}`}
                onClick={handleApplyClick}
                disabled={isApplied}
              >
                {isApplied ? 'Applied' : 'Apply Now'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container job-content-layout section-padding">
        <main className="job-description-section">
          <h2>Job Description</h2>
          <p className="description-text">{job.description}</p>
          
          <h3 className="mt-3 mb-1">Responsibilities</h3>
          <ul className="bullet-list">
            <li>Develop and maintain web applications using modern technologies.</li>
            <li>Collaborate with cross-functional teams to define, design, and ship new features.</li>
            <li>Ensure the performance, quality, and responsiveness of applications.</li>
            <li>Identify and correct bottlenecks and fix bugs.</li>
          </ul>

          <h3 className="mt-3 mb-1">Requirements</h3>
          <ul className="bullet-list">
            <li>Proven experience in the relevant tech stack.</li>
            <li>Strong understanding of software development principles.</li>
            <li>Excellent problem-solving and communication skills.</li>
            <li>Ability to work independently and as part of a team.</li>
          </ul>
        </main>
        
        <aside className="job-sidebar">
          <div className="sidebar-card">
            <h3>Job Overview</h3>
            <div className="overview-item">
              <IndianRupee className="overview-icon" />
              <div>
                <strong>Salary</strong>
                <p>{job.salary}</p>
              </div>
            </div>
            <div className="overview-item">
              <MapPin className="overview-icon" />
              <div>
                <strong>Location</strong>
                <p>{job.location}</p>
              </div>
            </div>
            <div className="overview-item">
              <Briefcase className="overview-icon" />
              <div>
                <strong>Job Type</strong>
                <p>{job.type}</p>
              </div>
            </div>
            <div className="overview-item">
              <Clock className="overview-icon" />
              <div>
                <strong>Experience</strong>
                <p>{job.experience}</p>
              </div>
            </div>
          </div>

          <div className="sidebar-card mt-2">
            <h3>Skills Required</h3>
            <div className="skills-wrap">
              {job.skills.map((skill, index) => (
                <span key={index} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {isApplyModalOpen && (
        <div className="apply-modal-overlay">
          <div className="apply-modal">
            <div className="apply-modal-header">
              <h2>Apply for {job.title}</h2>
              <button className="close-modal" onClick={() => setIsApplyModalOpen(false)}>&times;</button>
            </div>
            <form onSubmit={handleApplicationSubmit}>
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" required defaultValue={user?.name || ''} className="form-control" />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" required defaultValue={user?.email || ''} className="form-control" />
              </div>
              <div className="form-group">
                <label>Internship Experience *</label>
                <textarea placeholder="Describe your relevant internships..." required className="form-control" rows="3"></textarea>
              </div>
              <div className="form-group">
                <label>Work Experience *</label>
                <textarea placeholder="Describe your past work experience (or NA)..." required className="form-control" rows="3"></textarea>
              </div>
              <div className="apply-modal-actions mt-3">
                <button type="button" className="btn btn-outline" onClick={() => setIsApplyModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Submit Application</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetails;
