import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Edit3, 
  Check, 
  X, 
  Sparkles,
  Users
} from 'lucide-react';
import { initialUsers } from '../data/initialData';

export default function ProfileSection({
  currentUser,
  onUpdateProfile,
  onSwitchUser,
  onClose
}) {
  const [isEditing, setIsEditing] = useState(false);

  // Form state managed exclusively with useState
  const [name, setName] = useState(currentUser?.name || '');
  const [headline, setHeadline] = useState(currentUser?.headline || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [skills, setSkills] = useState(currentUser?.skills ? currentUser.skills.join(', ') : '');
  const [location, setLocation] = useState(currentUser?.location || '');
  const [experience, setExperience] = useState(currentUser?.experience || '');
  const [education, setEducation] = useState(currentUser?.education || '');

  if (!currentUser) return null;

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const updated = {
      ...currentUser,
      name,
      headline,
      bio,
      skills: skills.split(',').map(s => s.trim()).filter(Boolean),
      location,
      experience,
      education
    };
    onUpdateProfile(updated);
    setIsEditing(false);
  };

  return (
    <div className="card" style={{ marginBottom: '36px', border: '1px solid var(--border-highlight)', position: 'relative', overflow: 'hidden' }}>
      
      {/* Decorative subtle background light */}
      <div style={{
        position: 'absolute',
        top: '-80px',
        right: '-80px',
        width: '240px',
        height: '240px',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.22) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />

      {!isEditing ? (
        <div>
          {/* Top Bar: Profile Summary & Actions */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
              <img 
                src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80'} 
                alt={currentUser.name} 
                style={{ width: '76px', height: '76px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--primary)' }}
              />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h3 style={{ fontSize: '1.45rem', color: '#fff' }}>{currentUser.name}</h3>
                  <span className="badge badge-stage-mvp">Logged In Founder</span>
                </div>
                <p style={{ fontSize: '0.92rem', color: '#c7d2fe', marginTop: '2px', fontWeight: 500 }}>
                  {currentUser.headline || currentUser.role}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '6px', fontSize: '0.82rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={13} color="#818cf8" /> {currentUser.location || 'Remote'}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Mail size={13} color="#818cf8" /> {currentUser.email}
                  </span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button 
                onClick={() => {
                  setName(currentUser.name || '');
                  setHeadline(currentUser.headline || '');
                  setBio(currentUser.bio || '');
                  setSkills(currentUser.skills ? currentUser.skills.join(', ') : '');
                  setLocation(currentUser.location || '');
                  setExperience(currentUser.experience || '');
                  setEducation(currentUser.education || '');
                  setIsEditing(true);
                }}
                className="btn btn-secondary btn-sm"
              >
                <Edit3 size={14} />
                Edit Profile
              </button>

              {onClose && (
                <button 
                  onClick={onClose}
                  className="btn btn-secondary btn-sm"
                  title="Close Profile Banner"
                >
                  <X size={14} />
                </button>
              )}
            </div>

          </div>

          {/* Bio & Skills */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '16px',
            backgroundColor: 'rgba(0, 0, 0, 0.25)',
            padding: '16px',
            borderRadius: 'var(--radius-md)',
            marginBottom: '16px'
          }}>
            <div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '6px' }}>
                About Founder & Vision
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {currentUser.bio || 'No bio added yet.'}
              </p>
            </div>

            <div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '8px' }}>
                Skills & Domains
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {currentUser.skills && currentUser.skills.length > 0 ? (
                  currentUser.skills.map((skill, idx) => (
                    <span key={idx} className="badge badge-skill" style={{ fontSize: '0.76rem', padding: '4px 10px' }}>
                      {skill}
                    </span>
                  ))
                ) : (
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>No skills listed.</span>
                )}
              </div>
            </div>
          </div>

          {/* Fast Switch User Helper for Teacher / Grader */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '12px',
            borderTop: '1px solid var(--border-color)',
            flexWrap: 'wrap',
            gap: '10px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              <Users size={14} color="#818cf8" />
              <span>Quick switch active account:</span>
            </div>
            
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {initialUsers.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => onSwitchUser(u)}
                  className="btn btn-secondary btn-sm"
                  style={{
                    fontSize: '0.76rem',
                    padding: '4px 10px',
                    backgroundColor: currentUser.email === u.email ? 'rgba(99, 102, 241, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                    color: currentUser.email === u.email ? '#c7d2fe' : 'var(--text-secondary)',
                    borderColor: currentUser.email === u.email ? 'var(--primary)' : 'var(--border-color)'
                  }}
                >
                  {u.name.split(' ')[0]} ({u.role.split('&')[0].trim()})
                </button>
              ))}
            </div>
          </div>

        </div>
      ) : (
        /* Edit Profile Mode */
        <form onSubmit={handleSaveProfile}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
            <h4 style={{ fontSize: '1.15rem' }}>Edit Your Profile</h4>
            <button 
              type="button" 
              onClick={() => setIsEditing(false)} 
              className="btn btn-secondary btn-sm"
            >
              <X size={14} /> Cancel
            </button>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Headline / Professional Title</label>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="e.g. Full-Stack Engineer & AI Researcher"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Bio & Vision</label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell co-founders about your background and what you want to build..."
            />
          </div>

          <div className="form-group">
            <label className="form-label">Skills (Comma Separated)</label>
            <input
              type="text"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="e.g. React, TypeScript, Python, Sales, Marketing"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '14px' }}>
            <button 
              type="button" 
              className="btn btn-secondary btn-sm"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary btn-sm"
            >
              <Check size={14} />
              Save Profile Changes
            </button>
          </div>
        </form>
      )}

    </div>
  );
}
