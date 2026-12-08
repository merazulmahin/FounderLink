import React, { useState } from 'react';
import { X, Sparkles, Plus, Check } from 'lucide-react';
import { CATEGORIES, STAGES } from '../data/initialData';

export default function IdeaFormModal({
  isOpen,
  onClose,
  initialData = null, // if null => Create mode; if object => Update mode
  onSubmit
}) {
  const isEditMode = Boolean(initialData);

  // Strictly useState only - no useEffect
  const [title, setTitle] = useState(initialData?.title || '');
  const [tagline, setTagline] = useState(initialData?.tagline || '');
  const [category, setCategory] = useState(initialData?.category || CATEGORIES[1]);
  const [stage, setStage] = useState(initialData?.stage || STAGES[1]);
  const [equity, setEquity] = useState(initialData?.equity || '20% - 30% Equity');
  const [location, setLocation] = useState(initialData?.location || 'Remote / Worldwide');
  const [requiredRoles, setRequiredRoles] = useState(initialData?.requiredRoles ? initialData.requiredRoles.join(', ') : 'Technical Co-founder, Full-Stack Dev');
  const [requiredSkills, setRequiredSkills] = useState(initialData?.requiredSkills ? initialData.requiredSkills.join(', ') : 'React, Node.js, Python');
  const [description, setDescription] = useState(initialData?.description || '');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please provide a startup title.');
      return;
    }
    if (!tagline.trim()) {
      setError('Please provide a short 1-line pitch/tagline.');
      return;
    }
    if (!description.trim()) {
      setError('Please provide a detailed project description.');
      return;
    }

    const postPayload = {
      title: title.trim(),
      tagline: tagline.trim(),
      category,
      stage,
      equity: equity.trim() || 'Negotiable Equity',
      location: location.trim() || 'Remote',
      requiredRoles: requiredRoles.split(',').map(r => r.trim()).filter(Boolean),
      requiredSkills: requiredSkills.split(',').map(s => s.trim()).filter(Boolean),
      description: description.trim(),
    };

    onSubmit(postPayload);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
        
        {/* Header */}
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={20} color="#818cf8" />
              {isEditMode ? 'Edit Startup Idea' : 'Post New Startup Idea'}
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {isEditMode 
                ? 'Update your startup pitch and co-founder requirements' 
                : 'Share your vision with ambitious developers, marketers, and co-founders'}
            </p>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {error && (
          <div style={{
            backgroundColor: 'rgba(244, 63, 94, 0.12)',
            border: '1px solid rgba(244, 63, 94, 0.3)',
            color: '#f87171',
            padding: '10px 14px',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.84rem',
            marginBottom: '18px'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          
          {/* Startup Title */}
          <div className="form-group">
            <label className="form-label">Startup Title *</label>
            <input
              type="text"
              placeholder="e.g. NexusAI – Autonomous Sales Intelligence"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* 1-Line Tagline */}
          <div className="form-group">
            <label className="form-label">1-Line Elevator Pitch / Tagline *</label>
            <input
              type="text"
              placeholder="e.g. AI engine that automates outbound lead enrichment and converts qualified B2B pipelines."
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              required
            />
          </div>

          {/* Category & Stage */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Industry / Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.filter(c => c !== 'All Categories').map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Current Stage</label>
              <select value={stage} onChange={(e) => setStage(e.target.value)}>
                {STAGES.filter(s => s !== 'All Stages').map((stg) => (
                  <option key={stg} value={stg}>{stg}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Equity & Location */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Equity / Compensation Offer</label>
              <input
                type="text"
                placeholder="e.g. 20% - 30% Equity or 50/50 Split"
                value={equity}
                onChange={(e) => setEquity(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Location / Working Mode</label>
              <input
                type="text"
                placeholder="e.g. Remote / San Francisco / Hybrid"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>

          {/* Roles Looking For */}
          <div className="form-group">
            <label className="form-label">Roles Needed (Comma Separated)</label>
            <input
              type="text"
              placeholder="e.g. Technical Co-founder / CTO, Growth Marketing Lead"
              value={requiredRoles}
              onChange={(e) => setRequiredRoles(e.target.value)}
            />
            <div className="form-help">Specify key leadership or co-founder roles you are seeking.</div>
          </div>

          {/* Skills Required */}
          <div className="form-group">
            <label className="form-label">Required Skills (Comma Separated)</label>
            <input
              type="text"
              placeholder="e.g. React, Node.js, Python, PostgreSQL, AWS"
              value={requiredSkills}
              onChange={(e) => setRequiredSkills(e.target.value)}
            />
            <div className="form-help">List technologies, frameworks, or business domains required.</div>
          </div>

          {/* Detailed Description */}
          <div className="form-group">
            <label className="form-label">Detailed Project Pitch & Problem/Solution *</label>
            <textarea
              rows={5}
              placeholder="Describe the problem you are solving, target market, current traction/progress, and what you are looking for in a co-founder..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ minWidth: '140px' }}
            >
              {isEditMode ? (
                <>
                  <Check size={16} />
                  Save Changes
                </>
              ) : (
                <>
                  <Plus size={16} />
                  Publish Idea
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
