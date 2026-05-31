import { MapPin, IndianRupee, Clock, Bookmark, BookmarkCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import '../styles/JobCard.css';

const JobCard = ({ job }) => {
  const { savedJobs, saveJob, unsaveJob } = useJobs();
  const { user } = useAuth();
  
  const isSaved = savedJobs.includes(job.id);

  const handleSave = (e) => {
    e.preventDefault();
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

  return (
    <Link to={`/jobs/${job.id}`} className="job-card animate-fade-in">
      <div className="job-card-header">
        <div className="company-logo-placeholder">
          {job.company.charAt(0)}
        </div>
        <div className="job-card-title-group">
          <h3 className="job-title">{job.title}</h3>
          <p className="company-name">{job.company}</p>
        </div>
        <button 
          className="save-btn" 
          onClick={handleSave}
          title={isSaved ? "Unsave Job" : "Save Job"}
        >
          {isSaved ? <BookmarkCheck className="saved-icon" /> : <Bookmark />}
        </button>
      </div>
      
      <div className="job-tags">
        <span className="tag type-tag">{job.type}</span>
        <span className="tag level-tag">{job.experience}</span>
      </div>

      <div className="job-details-row">
        <div className="detail-item">
          <MapPin size={16} />
          <span>{job.location}</span>
        </div>
        <div className="detail-item">
          <IndianRupee size={16} />
          <span>{job.salary}</span>
        </div>
        <div className="detail-item">
          <Clock size={16} />
          <span>{job.postedAt}</span>
        </div>
      </div>

      <div className="job-card-footer">
        <button className="btn btn-primary w-full">Apply Now</button>
      </div>
    </Link>
  );
};

export default JobCard;
