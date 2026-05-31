import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, Mail, Lock, User, Calendar } from 'lucide-react';
import '../styles/Auth.css';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dob, setDob] = useState('');
  const [role, setRole] = useState('candidate');
  const [error, setError] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (name && email && password && dob) {
      const result = signup(name, email, password, role, dob);
      if (result.success) {
        navigate(role === 'candidate' ? '/candidate-dashboard' : '/recruiter-dashboard');
      } else {
        setError(result.error);
      }
    }
  };

  return (
    <div className="auth-page animate-fade-in">
      <div className="auth-split-container">
        <div className="auth-image-side animate-slide-in-left">
          <div className="image-content">
            <h1>Discover Your Dream Job</h1>
            <p>Join our platform and connect with thousands of employers worldwide.</p>
            <div className="illustration-wrapper floating">
              <img src="/signup-illustration.png" alt="Job Portal Illustration" />
            </div>
          </div>
        </div>
        <div className="auth-form-side animate-slide-in-right">
          <div className="auth-card">
            <div className="auth-header text-center">
              <Link to="/" className="auth-logo">
                <Briefcase size={28} className="logo-icon" />
                <span>JobPortal</span>
              </Link>
              <h2>Create an account</h2>
              <p>Join thousands of professionals and employers</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="role-selector">
                <button 
                  type="button" 
                  className={`role-btn ${role === 'candidate' ? 'active' : ''}`}
                  onClick={() => setRole('candidate')}
                >
                  Candidate
                </button>
                <button 
                  type="button" 
                  className={`role-btn ${role === 'recruiter' ? 'active' : ''}`}
                  onClick={() => setRole('recruiter')}
                >
                  Employer
                </button>
              </div>

              <div className="form-group">
                <label>Full Name</label>
                <div className="input-with-icon">
                  <User size={18} className="input-icon" />
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Date of Birth</label>
                <div className="input-with-icon">
                  <Calendar size={18} className="input-icon" />
                  <input 
                    type="date" 
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    max={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <div className="input-with-icon">
                  <Mail size={18} className="input-icon" />
                  <input 
                    type="email" 
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-with-icon">
                  <Lock size={18} className="input-icon" />
                  <input 
                    type="password" 
                    placeholder="Create a strong password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-full mt-2">
                Create Account
              </button>
            </form>

            <div className="auth-footer text-center">
              <p>Already have an account? <Link to="/login">Sign in</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
