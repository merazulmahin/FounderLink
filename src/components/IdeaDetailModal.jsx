import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Coins, 
  Users, 
  Calendar, 
  Mail, 
  CheckCircle2, 
  Sparkles, 
  Edit3, 
  Trash2, 
  Send,
  ExternalLink
} from 'lucide-react';

export default function IdeaDetailModal({
  post,
  currentUser,
  onClose,
  onEdit,
  onDelete
}) {
  const [connectMessageSent, setConnectMessageSent] = useState(false);
  const [connectNote, setConnectNote] = useState('');
  const [showConnectBox, setShowConnectBox] = useState(false);

  if (!post) return null;

  const isOwner = currentUser && (currentUser.id === post.authorId || currentUser.email === post.authorEmail);

  const handleSendConnect = (e) => {
    e.preventDefault();
    setConnectMessageSent(true);
    setTimeout(() => {
      setShowConnectBox(false);
    }, 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '720px' }}>
        
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="badge badge-category">{post.category}</span>
            <span className="badge badge-stage-mvp">📍 {post.stage}</span>
            {isOwner && (
              <span className="badge" style={{ backgroundColor: 'rgba(99, 102, 241, 0.2)', color: '#c7d2fe' }}>
                Your Startup
              </span>
            )}
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Title & Tagline */}
        <h2 style={{ fontSize: '1.5rem', marginBottom: '10px', color: '#fff' }}>
          {post.title}
        </h2>
        <p style={{ fontSize: '1rem', color: '#c7d2fe', marginBottom: '20px', lineHeight: 1.5, fontWeight: 500 }}>
          {post.tagline}
        </p>

        {/* Quick Highlights Box */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '12px',
          padding: '14px',
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          marginBottom: '24px'
        }}>
          <div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Equity / Terms</div>
            <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#34d399', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
              <Coins size={15} />
              {post.equity || 'Negotiable Equity'}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Location & Mode</div>
            <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#fff', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
              <MapPin size={15} color="#818cf8" />
              {post.location || 'Remote'}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Posted On</div>
            <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
              <Calendar size={15} />
              {post.createdAt}
            </div>
          </div>
        </div>

        {/* Co-founder Requirements */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '1rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Users size={16} color="#818cf8" />
            Seeking Co-founders & Key Roles:
          </h4>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
            {post.requiredRoles?.map((role, idx) => (
              <span key={idx} style={{
                backgroundColor: 'rgba(99, 102, 241, 0.15)',
                color: '#c7d2fe',
                border: '1px solid rgba(99, 102, 241, 0.3)',
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '0.86rem',
                fontWeight: 600
              }}>
                🎯 {role}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {post.requiredSkills?.map((skill, idx) => (
              <span key={idx} className="badge badge-skill" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Full Project Description */}
        <div style={{ marginBottom: '28px' }}>
          <h4 style={{ fontSize: '1rem', marginBottom: '10px' }}>
            About the Startup & Problem Statement:
          </h4>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '16px',
            color: 'var(--text-secondary)',
            fontSize: '0.92rem',
            lineHeight: 1.7,
            whiteSpace: 'pre-line'
          }}>
            {post.description}
          </div>
        </div>

        {/* Founder Card */}
        <div style={{
          backgroundColor: 'rgba(99, 102, 241, 0.05)',
          border: '1px solid rgba(99, 102, 241, 0.2)',
          borderRadius: 'var(--radius-lg)',
          padding: '18px',
          marginBottom: '24px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img 
                src={post.authorAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'} 
                alt={post.authorName} 
                style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>{post.authorName}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{post.authorHeadline || 'Startup Founder'}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <a 
                href={`mailto:${post.authorEmail}`}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.82rem' }}
              >
                <Mail size={14} />
                {post.authorEmail}
              </a>
            </div>
          </div>
        </div>

        {/* Connection Form / Actions */}
        {showConnectBox ? (
          <form onSubmit={handleSendConnect} style={{
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            padding: '16px',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-highlight)',
            marginBottom: '16px'
          }}>
            {connectMessageSent ? (
              <div style={{ textAlign: 'center', padding: '12px', color: '#34d399', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <CheckCircle2 size={18} />
                Application & message sent successfully to {post.authorName}!
              </div>
            ) : (
              <>
                <label className="form-label">Introductory Note / Pitch to Founder</label>
                <textarea
                  rows={3}
                  placeholder={`Hi ${post.authorName}, I would love to connect regarding ${post.title}. My background in...`}
                  value={connectNote}
                  onChange={(e) => setConnectNote(e.target.value)}
                  style={{ marginBottom: '12px' }}
                  required
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                  <button 
                    type="button" 
                    className="btn btn-secondary btn-sm"
                    onClick={() => setShowConnectBox(false)}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-sm"
                  >
                    <Send size={14} />
                    Send Connection Pitch
                  </button>
                </div>
              </>
            )}
          </form>
        ) : null}

        {/* Modal Footer Actions */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '16px',
          borderTop: '1px solid var(--border-color)',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div>
            {isOwner && (
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => {
                    onClose();
                    onEdit(post);
                  }}
                  className="btn btn-secondary btn-sm"
                >
                  <Edit3 size={15} />
                  Edit Post
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onDelete(post);
                  }}
                  className="btn btn-outline-danger btn-sm"
                >
                  <Trash2 size={15} />
                  Delete Post
                </button>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            {!isOwner && !showConnectBox && (
              <button 
                className="btn btn-primary"
                onClick={() => setShowConnectBox(true)}
              >
                <Send size={15} />
                Connect / Apply to Join
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
