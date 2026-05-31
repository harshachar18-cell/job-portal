import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, Mail, Phone, MapPin, Edit2, 
  Briefcase, GraduationCap, Code, Award, 
  Link as LinkIcon, Globe, Camera, Plus, Trash2
} from 'lucide-react';
import '../styles/CandidateProfile.css';

const CandidateProfile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  // Profile Data starts empty for manual filling
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    title: "",
    email: user?.email || "",
    phone: "",
    location: "",
    about: "",
    skills: [],
    experience: [],
    education: [],
    projects: [],
    certifications: [],
    social: {
      github: "",
      linkedin: "",
      portfolio: ""
    }
  });

  // States for adding new items
  const [newSkill, setNewSkill] = useState("");
  const [newExp, setNewExp] = useState({ role: '', company: '', duration: '', description: '' });
  const [newEdu, setNewEdu] = useState({ degree: '', institution: '', year: '' });
  const [newProj, setNewProj] = useState({ name: '', tech: '', link: '' });
  const [newCert, setNewCert] = useState("");

  const handleSave = () => {
    setIsEditing(false);
    alert("Profile saved successfully!");
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      setProfileData({ ...profileData, skills: [...profileData.skills, newSkill.trim()] });
      setNewSkill("");
    }
  };

  const addExp = () => {
    if (newExp.role && newExp.company) {
      setProfileData({ 
        ...profileData, 
        experience: [...profileData.experience, { ...newExp, id: Date.now() }] 
      });
      setNewExp({ role: '', company: '', duration: '', description: '' });
    }
  };

  const addEdu = () => {
    if (newEdu.degree && newEdu.institution) {
      setProfileData({ 
        ...profileData, 
        education: [...profileData.education, { ...newEdu, id: Date.now() }] 
      });
      setNewEdu({ degree: '', institution: '', year: '' });
    }
  };

  const addProj = () => {
    if (newProj.name) {
      setProfileData({ 
        ...profileData, 
        projects: [...profileData.projects, { ...newProj, id: Date.now() }] 
      });
      setNewProj({ name: '', tech: '', link: '' });
    }
  };

  const addCert = () => {
    if (newCert.trim()) {
      setProfileData({ ...profileData, certifications: [...profileData.certifications, newCert.trim()] });
      setNewCert("");
    }
  };

  const removeItem = (type, indexOrId) => {
    if (type === 'skills') {
      const updated = profileData.skills.filter((_, i) => i !== indexOrId);
      setProfileData({ ...profileData, skills: updated });
    } else if (type === 'certifications') {
      const updated = profileData.certifications.filter((_, i) => i !== indexOrId);
      setProfileData({ ...profileData, certifications: updated });
    } else {
      const updated = profileData[type].filter(item => item.id !== indexOrId);
      setProfileData({ ...profileData, [type]: updated });
    }
  };

  return (
    <div className="candidate-profile animate-fade-in">
      <div className="profile-header-card">
        <div className="profile-cover"></div>
        <div className="profile-main-info">
          <div className="profile-avatar-container">
            <div className="profile-avatar-large">
              {profileData.name ? profileData.name.charAt(0) : "U"}
            </div>
            {isEditing && (
              <button className="edit-avatar-btn">
                <Camera size={16} />
              </button>
            )}
          </div>
          
          <div className="profile-title-area">
            <div style={{ flex: 1 }}>
              {isEditing ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input type="text" className="edit-input" placeholder="Full Name" value={profileData.name} onChange={e => setProfileData({...profileData, name: e.target.value})} />
                  <input type="text" className="edit-input" placeholder="Professional Title (e.g. Frontend Developer)" value={profileData.title} onChange={e => setProfileData({...profileData, title: e.target.value})} />
                </div>
              ) : (
                <>
                  <h2 className="profile-name">{profileData.name || "Your Name"}</h2>
                  <p className="profile-designation">{profileData.title || "Add your professional title"}</p>
                </>
              )}
            </div>
            <button 
              className={`btn ${isEditing ? 'btn-primary' : 'btn-outline'}`}
              onClick={isEditing ? handleSave : () => setIsEditing(true)}
              style={{ marginLeft: '1rem' }}
            >
              {isEditing ? 'Save Changes' : <><Edit2 size={16} /> Edit Profile</>}
            </button>
          </div>
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-column">
          <div className="profile-card">
            <h3>About Me</h3>
            {isEditing ? (
              <textarea 
                className="edit-input" 
                rows="4" 
                placeholder="Write a short bio about yourself..."
                value={profileData.about}
                onChange={e => setProfileData({...profileData, about: e.target.value})}
              ></textarea>
            ) : (
              <p className="profile-text">{profileData.about || "No bio added yet."}</p>
            )}
          </div>

          <div className="profile-card">
            <h3>Personal Information</h3>
            <ul className="info-list">
              <li>
                <Mail className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Email</span>
                  {isEditing ? <input type="email" className="edit-input" value={profileData.email} onChange={e => setProfileData({...profileData, email: e.target.value})} /> : <span>{profileData.email || "Not provided"}</span>}
                </div>
              </li>
              <li>
                <Phone className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Phone</span>
                  {isEditing ? <input type="text" className="edit-input" placeholder="+91 xxxxxxxxxx" value={profileData.phone} onChange={e => setProfileData({...profileData, phone: e.target.value})} /> : <span>{profileData.phone || "Not provided"}</span>}
                </div>
              </li>
              <li>
                <MapPin className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Location</span>
                  {isEditing ? <input type="text" className="edit-input" placeholder="City, State" value={profileData.location} onChange={e => setProfileData({...profileData, location: e.target.value})} /> : <span>{profileData.location || "Not provided"}</span>}
                </div>
              </li>
            </ul>
          </div>

          <div className="profile-card">
            <h3>Social Links</h3>
            <ul className="info-list">
              <li>
                <LinkIcon className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Github</span>
                  {isEditing ? <input type="text" className="edit-input" placeholder="github.com/..." value={profileData.social.github} onChange={e => setProfileData({...profileData, social: {...profileData.social, github: e.target.value}})} /> : <span>{profileData.social.github || "Not provided"}</span>}
                </div>
              </li>
              <li>
                <LinkIcon className="info-icon" />
                <div className="info-content">
                  <span className="info-label">LinkedIn</span>
                  {isEditing ? <input type="text" className="edit-input" placeholder="linkedin.com/in/..." value={profileData.social.linkedin} onChange={e => setProfileData({...profileData, social: {...profileData.social, linkedin: e.target.value}})} /> : <span>{profileData.social.linkedin || "Not provided"}</span>}
                </div>
              </li>
              <li>
                <Globe className="info-icon" />
                <div className="info-content">
                  <span className="info-label">Portfolio</span>
                  {isEditing ? <input type="text" className="edit-input" placeholder="yourwebsite.com" value={profileData.social.portfolio} onChange={e => setProfileData({...profileData, social: {...profileData.social, portfolio: e.target.value}})} /> : <span>{profileData.social.portfolio || "Not provided"}</span>}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="profile-column">
          <div className="profile-card">
            <h3><Code size={20} className="section-icon" /> Skills</h3>
            <div className="skills-container">
              {profileData.skills.map((skill, index) => (
                <span key={index} className="profile-skill-tag">
                  {skill} 
                  {isEditing && <button className="remove-tag-btn" onClick={() => removeItem('skills', index)}><Trash2 size={12} /></button>}
                </span>
              ))}
            </div>
            {isEditing && (
              <div className="add-form-inline mt-1">
                <input type="text" className="edit-input" placeholder="e.g. React.js" value={newSkill} onChange={e => setNewSkill(e.target.value)} />
                <button className="btn btn-outline btn-sm" onClick={addSkill}><Plus size={16} /> Add</button>
              </div>
            )}
            {!isEditing && profileData.skills.length === 0 && <p className="text-muted">No skills added yet.</p>}
          </div>

          <div className="profile-card">
            <h3><Briefcase size={20} className="section-icon" /> Experience</h3>
            <div className="timeline">
              {profileData.experience.map(exp => (
                <div key={exp.id} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <h4>{exp.role}</h4>
                      {isEditing && <button className="icon-btn-small" onClick={() => removeItem('experience', exp.id)}><Trash2 size={14}/></button>}
                    </div>
                    <p className="timeline-meta">{exp.company} • {exp.duration}</p>
                    <p className="timeline-desc">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
            {!isEditing && profileData.experience.length === 0 && <p className="text-muted">No experience added yet.</p>}
            
            {isEditing && (
              <div className="add-form-box mt-2">
                <h4>Add Experience</h4>
                <input type="text" className="edit-input mb-1" placeholder="Job Role" value={newExp.role} onChange={e => setNewExp({...newExp, role: e.target.value})} />
                <input type="text" className="edit-input mb-1" placeholder="Company Name" value={newExp.company} onChange={e => setNewExp({...newExp, company: e.target.value})} />
                <input type="text" className="edit-input mb-1" placeholder="Duration (e.g. Jan 2021 - Present)" value={newExp.duration} onChange={e => setNewExp({...newExp, duration: e.target.value})} />
                <textarea className="edit-input mb-1" rows="2" placeholder="Description" value={newExp.description} onChange={e => setNewExp({...newExp, description: e.target.value})}></textarea>
                <button className="btn btn-outline btn-sm" onClick={addExp}>Add Experience</button>
              </div>
            )}
          </div>

          <div className="profile-card">
            <h3><GraduationCap size={20} className="section-icon" /> Education</h3>
            <div className="timeline">
              {profileData.education.map(edu => (
                <div key={edu.id} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <h4>{edu.degree}</h4>
                      {isEditing && <button className="icon-btn-small" onClick={() => removeItem('education', edu.id)}><Trash2 size={14}/></button>}
                    </div>
                    <p className="timeline-meta">{edu.institution}</p>
                    <p className="timeline-desc">{edu.year}</p>
                  </div>
                </div>
              ))}
            </div>
            {!isEditing && profileData.education.length === 0 && <p className="text-muted">No education added yet.</p>}
            
            {isEditing && (
              <div className="add-form-box mt-2">
                <h4>Add Education</h4>
                <input type="text" className="edit-input mb-1" placeholder="Degree / Certificate" value={newEdu.degree} onChange={e => setNewEdu({...newEdu, degree: e.target.value})} />
                <input type="text" className="edit-input mb-1" placeholder="Institution Name" value={newEdu.institution} onChange={e => setNewEdu({...newEdu, institution: e.target.value})} />
                <input type="text" className="edit-input mb-1" placeholder="Year (e.g. 2018 - 2022)" value={newEdu.year} onChange={e => setNewEdu({...newEdu, year: e.target.value})} />
                <button className="btn btn-outline btn-sm" onClick={addEdu}>Add Education</button>
              </div>
            )}
          </div>

          <div className="split-grid">
            <div className="profile-card">
              <h3><Globe size={20} className="section-icon" /> Projects</h3>
              <ul className="simple-list">
                {profileData.projects.map(proj => (
                  <li key={proj.id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong>{proj.name}</strong>
                      {isEditing && <button className="icon-btn-small" onClick={() => removeItem('projects', proj.id)}><Trash2 size={14}/></button>}
                    </div>
                    <p>{proj.tech}</p>
                  </li>
                ))}
              </ul>
              {!isEditing && profileData.projects.length === 0 && <p className="text-muted">No projects added yet.</p>}
              
              {isEditing && (
                <div className="add-form-box mt-2">
                  <input type="text" className="edit-input mb-1" placeholder="Project Name" value={newProj.name} onChange={e => setNewProj({...newProj, name: e.target.value})} />
                  <input type="text" className="edit-input mb-1" placeholder="Technologies used" value={newProj.tech} onChange={e => setNewProj({...newProj, tech: e.target.value})} />
                  <button className="btn btn-outline btn-sm" onClick={addProj}>Add Project</button>
                </div>
              )}
            </div>
            
            <div className="profile-card">
              <h3><Award size={20} className="section-icon" /> Certifications</h3>
              <ul className="simple-list">
                {profileData.certifications.map((cert, index) => (
                  <li key={index}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong>{cert}</strong>
                      {isEditing && <button className="icon-btn-small" onClick={() => removeItem('certifications', index)}><Trash2 size={14}/></button>}
                    </div>
                  </li>
                ))}
              </ul>
              {!isEditing && profileData.certifications.length === 0 && <p className="text-muted">No certifications added yet.</p>}
              
              {isEditing && (
                <div className="add-form-box mt-2">
                  <input type="text" className="edit-input mb-1" placeholder="Certification Name" value={newCert} onChange={e => setNewCert(e.target.value)} />
                  <button className="btn btn-outline btn-sm" onClick={addCert}>Add Cert</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateProfile;
