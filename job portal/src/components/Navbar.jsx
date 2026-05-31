import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, User, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <Briefcase className="logo-icon" />
          <span>JobPortal</span>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-menu desktop-only">
          <Link to="/jobs" className="nav-link">Find Jobs</Link>
          
          {user ? (
            <>
              {user.role === 'recruiter' ? (
                <Link to="/recruiter-dashboard" className="nav-link">Dashboard</Link>
              ) : (
                <Link to="/candidate-dashboard" className="nav-link">Dashboard</Link>
              )}
              <div className="user-profile">
                <User size={20} />
                <span>{user.name}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="mobile-toggle mobile-only" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu mobile-only animate-fade-in">
          <Link to="/jobs" className="nav-link" onClick={() => setIsMenuOpen(false)}>Find Jobs</Link>
          
          {user ? (
            <>
              <Link 
                to={user.role === 'recruiter' ? "/recruiter-dashboard" : "/candidate-dashboard"} 
                className="nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
              <button onClick={handleLogout} className="btn btn-outline w-full mt-2">
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link" onClick={() => setIsMenuOpen(false)}>Login</Link>
              <Link to="/signup" className="btn btn-primary w-full mt-2" onClick={() => setIsMenuOpen(false)}>Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
