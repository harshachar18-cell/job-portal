import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, MapPin } from 'lucide-react';
import { useJobs } from '../context/JobContext';
import JobCard from '../components/JobCard';
import '../styles/JobListings.css';

const JobListings = () => {
  const { jobs } = useJobs();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [category, setCategory] = useState('');
  const [experience, setExperience] = useState('');
  
  const [filteredJobs, setFilteredJobs] = useState(jobs);

  const applyFilters = () => {
    let result = jobs;

    if (searchTerm) {
      const lowerQ = searchTerm.toLowerCase();
      result = result.filter(job => 
        job.title.toLowerCase().includes(lowerQ) || 
        job.company.toLowerCase().includes(lowerQ) ||
        job.skills.some(skill => skill.toLowerCase().includes(lowerQ))
      );
    }

    if (location) {
      result = result.filter(job => 
        job.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (category) {
      result = result.filter(job => job.category === category);
    }

    if (experience) {
      result = result.filter(job => job.experience === experience);
    }

    setFilteredJobs(result);
  };

  useEffect(() => {
    applyFilters();
  }, [searchTerm, location, category, experience, jobs]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchParams({ q: searchTerm, location: location });
    applyFilters();
  };

  return (
    <div className="job-listings-page animate-fade-in">
      {/* Search Header */}
      <div className="search-header-bg">
        <div className="container">
          <form className="main-search-form" onSubmit={handleSearchSubmit}>
            <div className="search-inputs-wrapper">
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
            </div>
            <button type="submit" className="btn btn-primary search-btn-large">
              Find Jobs
            </button>
          </form>
        </div>
      </div>

      <div className="container jobs-layout">
        {/* Sidebar Filters */}
        <aside className="filters-sidebar">
          <div className="filter-card">
            <div className="filter-header">
              <h3><Filter size={18} /> Filters</h3>
              <button 
                className="clear-btn"
                onClick={() => {
                  setCategory('');
                  setExperience('');
                  setSearchTerm('');
                  setLocation('');
                  setSearchParams({});
                }}
              >
                Clear all
              </button>
            </div>
            
            <div className="filter-group">
              <h4>Category</h4>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="filter-select">
                <option value="">All Categories</option>
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Management">Management</option>
                <option value="Data">Data</option>
              </select>
            </div>

            <div className="filter-group">
              <h4>Experience Level</h4>
              <select value={experience} onChange={(e) => setExperience(e.target.value)} className="filter-select">
                <option value="">All Levels</option>
                <option value="Entry-Level">Entry-Level</option>
                <option value="Mid-Level">Mid-Level</option>
                <option value="Senior">Senior</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="results-section">
          <div className="results-header">
            <h2>{filteredJobs.length} {filteredJobs.length === 1 ? 'Job' : 'Jobs'} Found</h2>
            <div className="sort-by">
              <span>Sort by:</span>
              <select className="sort-select">
                <option>Most Relevant</option>
                <option>Most Recent</option>
              </select>
            </div>
          </div>

          {filteredJobs.length > 0 ? (
            <div className="jobs-list-grid">
              {filteredJobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>No jobs match your search</h3>
              <p>Try adjusting your filters or search terms.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobListings;
