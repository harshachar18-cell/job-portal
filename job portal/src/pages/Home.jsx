import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Briefcase } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import JobCard from '../components/JobCard';
import '../styles/Home.css';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();
  const { jobs } = useJobs();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm) params.append('q', searchTerm);
    if (location) params.append('location', location);
    navigate(`/jobs?${params.toString()}`);
  };

  const featuredJobs = jobs.slice(0, 3); // Get top 3 jobs

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Find Your Dream Job <br />
              <span className="text-gradient">Today</span>
            </h1>
            <p className="hero-subtitle">
              Discover thousands of job opportunities with top companies. 
              Your next big career move starts here.
            </p>
            
            <form className="hero-search-form" onSubmit={handleSearch}>
              <div className="search-input-group">
                <Search className="search-icon" size={20} />
                <input 
                  type="text" 
                  placeholder="Job title, keywords, or company" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
              
              <div className="search-divider"></div>
              
              <div className="search-input-group">
                <MapPin className="search-icon" size={20} />
                <input 
                  type="text" 
                  placeholder="City, state, or remote" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="search-input"
                />
              </div>
              
              <button type="submit" className="btn btn-primary search-btn">
                Search Jobs
              </button>
            </form>

            <div className="popular-searches">
              <span>Popular:</span>
              <button className="tag" onClick={() => navigate('/jobs?q=Frontend')}>Frontend</button>
              <button className="tag" onClick={() => navigate('/jobs?q=Remote')}>Remote</button>
              <button className="tag" onClick={() => navigate('/jobs?q=Designer')}>Designer</button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="featured-jobs-section section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Featured Jobs</h2>
            <p className="section-subtitle">Explore top opportunities hand-picked for you.</p>
          </div>
          
          <div className="jobs-grid">
            {featuredJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <div className="text-center mt-4">
            <button className="btn btn-outline" onClick={() => navigate('/jobs')}>
              View All Jobs
            </button>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="how-it-works-section section-padding bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Get your dream job in 3 simple steps</p>
          </div>
          
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-icon-wrapper">
                <div className="step-icon">1</div>
              </div>
              <h3>Create an Account</h3>
              <p>Sign up and complete your profile to stand out to employers.</p>
            </div>
            <div className="step-card">
              <div className="step-icon-wrapper">
                <div className="step-icon">2</div>
              </div>
              <h3>Search Jobs</h3>
              <p>Use our advanced filters to find the perfect role for you.</p>
            </div>
            <div className="step-card">
              <div className="step-icon-wrapper">
                <div className="step-icon">3</div>
              </div>
              <h3>Apply Easily</h3>
              <p>Apply to multiple jobs with just one click using your profile.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
