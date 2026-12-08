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
  Layers, 
  PlusCircle,
  Sparkles
} from 'lucide-react';
import IdeaCard from './IdeaCard';

export default function ProfileView({
  currentUser,
  userPosts,
  onUpdateProfile,
  onOpenCreateIdea,
  onViewDetails,
  onEditPost,
  onDeletePost
}) {
  const [isEditing, setIsEditing] = useState(false);

  // Local form state for editing profile using useState
  const [name, setName] = useState(currentUser?.name || '');
  const [headline, setHeadline] = useState(currentUser?.headline || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [skills, setSkills] = useState(currentUser?.skills ? currentUser.skills.join(', ') : '');
  const [location, setLocation] = useState(currentUser?.location || '');
  const [experience, setExperience] = useState(currentUser?.experience || '');
  const [education, setEducation] = useState(currentUser?.education || '');

  if (!currentUser) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h3>Please log in to view your profile</h3>
      </div>
    );
  }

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
    <div style={{ paddingBottom: '60px' }}>
      
      {/* Profile Header Banner */}
      <div className="card" style={{ marginBottom: '32px', position: 'relative', overflow: 'hidden' }}>
        
        {/* Decorative background glow */}
        <div style={{
          position: 'absolute',
          top: '-60px',
          right: '-60px',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }} />

        {!isEditing ? (
          <div>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', marginBottom: '20px' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                <img 
                  src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80'} 
                  alt={currentUser.name} 
                  style={{ width: '84px', height: '84px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--primary)' }}
                />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h2 style={{ fontSize: '1.6rem', color: '#fff' }}>{currentUser.name}</h2>
                    <span className="badge badge-stage-mvp">Founder Profile</span>
                  </div>
                  <p style={{ fontSize: '0.95rem', color: '#c7d2fe', marginTop: '4px', fontWeight: 500 }}>
                    {currentUser.headline || currentUser.role}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '8px', fontSize: '0.84rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <MapPin size={14} color="#818cf8" /> {currentUser.location || 'Remote'}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <Mail size={14} color="#818cf8" /> {currentUser.email}
                    </span>
                  </div>
                </div>
              </div>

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
                className="btn btn-secondary"
                style={{ fontSize: '0.88rem' }}
              >
                <Edit3 size={15} />
                Edit Profile
              </button>
            </div>

            {/* Bio */}
            <div style={{ marginBottom: '24px', backgroundColor: 'rgba(0, 0, 0, 0.25)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <h4 style={{ fontSize: '0.88rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 700 }}>
                About Me / Entrepreneurial Vision
              </h4>
              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {currentUser.bio || 'No bio added yet.'}
              </p>
            </div>

            {/* Skills & Expertise */}
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '0.88rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '10px', fontWeight: 700 }}>
                Skills & Domain Expertise
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {currentUser.skills && currentUser.skills.length > 0 ? (
                  currentUser.skills.map((skill, idx) => (
                    <span key={idx} style={{
                      backgroundColor: 'rgba(99, 102, 241, 0.12)',
                      color: '#a5b4fc',
                      border: '1px solid rgba(99, 102, 241, 0.25)',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      fontSize: '0.84rem',
                      fontWeight: 600
                    }}>
                      {skill}
                    </span>
                  ))
                ) : (
                  <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>No skills listed yet.</span>
                )}
              </div>
            </div>

            {/* Experience & Education */}
            {(currentUser.experience || currentUser.education) && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginTop: '16px' }}>
                {currentUser.experience && (
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', backgroundColor: 'rgba(255, 255, 255, 0.02)', padding: '12px', borderRadius: 'var(--radius-md)' }}>
                    <Briefcase size={18} color="#818cf8" style={{ marginTop: '2px' }} />
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>EXPERIENCE</div>
                      <div style={{ fontSize: '0.88rem', color: '#fff', marginTop: '2px' }}>{currentUser.experience}</div>
                    </div>
                  </div>
                )}
                {currentUser.education && (
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', backgroundColor: 'rgba(255, 255, 255, 0.02)', padding: '12px', borderRadius: 'var(--radius-md)' }}>
                    <GraduationCap size={18} color="#818cf8" style={{ marginTop: '2px' }} />
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>EDUCATION</div>
                      <div style={{ fontSize: '0.88rem', color: '#fff', marginTop: '2px' }}>{currentUser.education}</div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* Profile Edit Form */
          <form onSubmit={handleSaveProfile}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              <h3 style={{ fontSize: '1.25rem' }}>Edit Your Profile</h3>
              <button 
                type="button" 
                onClick={() => setIsEditing(false)} 
                className="btn btn-secondary btn-sm"
              >
                <X size={16} /> Cancel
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
                rows={3}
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

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Experience Summary</label>
                <input
                  type="text"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  placeholder="e.g. 5 years at tech companies"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Education</label>
                <input
                  type="text"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  placeholder="e.g. B.S. Computer Science"
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn btn-primary"
              >
                <Check size={16} />
                Save Profile Changes
              </button>
            </div>
          </form>
        )}

      </div>

      {/* User's Startup Posts Section */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h3 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={20} color="#818cf8" />
              My Startup Posts ({userPosts.length})
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Manage, edit, or delete the startup pitches you have created
            </p>
          </div>

          <button 
            onClick={onOpenCreateIdea}
            className="btn btn-primary btn-sm"
          >
            <PlusCircle size={15} />
            Post Another Idea
          </button>
        </div>

        {userPosts.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              color: '#818cf8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px'
            }}>
              <Sparkles size={26} />
            </div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>You haven't posted any startup ideas yet</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Share your startup concept to find technical or business co-founders!
            </p>
            <div>
              <button onClick={onOpenCreateIdea} className="btn btn-primary">
                <PlusCircle size={16} />
                Post Your First Idea
              </button>
            </div>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
            gap: '24px'
          }}>
            {userPosts.map((post) => (
              <IdeaCard
                key={post.id}
                post={post}
                currentUser={currentUser}
                onViewDetails={onViewDetails}
                onEdit={onEditPost}
                onDelete={onDeletePost}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
