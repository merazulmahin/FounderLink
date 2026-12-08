import React from 'react';
import { 
  Building, 
  MapPin, 
  Coins, 
  Users, 
  Edit3, 
  Trash2, 
  ArrowUpRight, 
  Calendar, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function IdeaCard({
  post,
  currentUser,
  onViewDetails,
  onEdit,
  onDelete
}) {
  const isOwner = currentUser && (currentUser.id === post.authorId || currentUser.email === post.authorEmail);

  // Stage badge class mapping
  const getStageBadge = (stage) => {
    switch (stage) {
      case 'Idea Stage':
        return <span className="badge badge-stage-idea">⚡ {stage}</span>;
      case 'Prototype / MVP':
        return <span className="badge badge-stage-mvp">🛠️ {stage}</span>;
      case 'Early Traction':
        return <span className="badge badge-stage-traction">🚀 {stage}</span>;
      case 'Scaling':
        return <span className="badge" style={{ backgroundColor: 'rgba(168, 85, 247, 0.15)', color: '#c084fc', border: '1px solid rgba(168, 85, 247, 0.3)' }}>📈 {stage}</span>;
      default:
        return <span className="badge badge-category">{stage}</span>;
    }
  };

  return (
    <div className="card" style={{ height: '100%', position: 'relative' }}>
      
      {/* Top Meta Badges & Owner Badge */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <span className="badge badge-category">{post.category}</span>
          {getStageBadge(post.stage)}
        </div>

        {isOwner && (
          <span style={{
            fontSize: '0.72rem',
            fontWeight: 700,
            backgroundColor: 'rgba(99, 102, 241, 0.2)',
            color: '#c7d2fe',
            border: '1px solid rgba(99, 102, 241, 0.4)',
            padding: '2px 8px',
            borderRadius: '9999px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <CheckCircle2 size={12} />
            Your Post
          </span>
        )}
      </div>

      {/* Title & Tagline */}
      <h3 
        onClick={() => onViewDetails(post)}
        style={{ 
          fontSize: '1.2rem', 
          marginBottom: '8px', 
          cursor: 'pointer',
          color: '#fff',
          transition: 'color 0.2s'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.color = '#818cf8'; }}
        onMouseLeave={(e) => { e.currentTarget.style.color = '#fff'; }}
      >
        {post.title}
      </h3>

      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
        {post.tagline}
      </p>

      {/* Required Roles & Skills */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Users size={12} /> Looking For:
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
          {post.requiredRoles?.slice(0, 2).map((role, idx) => (
            <span key={idx} style={{
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              color: '#a5b4fc',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              padding: '2px 8px',
              borderRadius: '6px',
              fontSize: '0.74rem',
              fontWeight: 600
            }}>
              {role}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {post.requiredSkills?.slice(0, 4).map((skill, idx) => (
            <span key={idx} className="badge badge-skill">
              {skill}
            </span>
          ))}
          {post.requiredSkills?.length > 4 && (
            <span className="badge badge-skill" style={{ color: 'var(--text-muted)' }}>
              +{post.requiredSkills.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Terms, Equity & Location */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        padding: '10px 12px',
        backgroundColor: 'rgba(0, 0, 0, 0.25)',
        borderRadius: 'var(--radius-md)',
        marginBottom: '16px',
        fontSize: '0.8rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#34d399', fontWeight: 600 }}>
          <Coins size={14} />
          {post.equity || 'Negotiable Equity'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
          <MapPin size={13} />
          {post.location || 'Remote'}
        </div>
      </div>

      {/* Founder & Actions Footer */}
      <div style={{ 
        marginTop: 'auto', 
        paddingTop: '14px', 
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        
        {/* Founder Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img 
            src={post.authorAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'} 
            alt={post.authorName} 
            style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
          />
          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#fff' }}>{post.authorName}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Calendar size={11} /> {post.createdAt}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {isOwner ? (
            <>
              <button 
                onClick={() => onEdit(post)}
                className="btn btn-secondary btn-sm"
                title="Edit Idea"
                style={{ padding: '6px 10px', fontSize: '0.8rem' }}
              >
                <Edit3 size={14} />
                Edit
              </button>
              <button 
                onClick={() => onDelete(post)}
                className="btn btn-outline-danger btn-sm"
                title="Delete Idea"
                style={{ padding: '6px 10px' }}
              >
                <Trash2 size={14} />
              </button>
            </>
          ) : (
            <button 
              onClick={() => onViewDetails(post)}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.8rem', padding: '6px 12px' }}
            >
              Details
              <ArrowUpRight size={14} />
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
