import { Link } from 'react-router-dom';
import { Briefcase, Mail, Globe } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/" className="navbar-logo">
            <Briefcase className="logo-icon" />
            <span>JobPortal</span>
          </Link>
          <p className="footer-desc">
            Connecting talented professionals with world-class opportunities. Build your career with us today.
          </p>
        </div>
        
        <div className="footer-links">
          <h3>For Candidates</h3>
          <ul>
            <li><Link to="/jobs">Browse Jobs</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Register</Link></li>
          </ul>
        </div>
        
        <div className="footer-links">
          <h3>For Employers</h3>
          <ul>
            <li><Link to="/login">Post a Job</Link></li>
            <li><Link to="/login">Recruiter Dashboard</Link></li>
            <li><Link to="/">Pricing</Link></li>
          </ul>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#" className="social-icon"><Mail size={20} /></a>
            <a href="#" className="social-icon"><Globe size={20} /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} JobPortal. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
