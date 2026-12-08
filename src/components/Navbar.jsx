import React, { useState } from 'react';
import { Rocket, PlusCircle, User, LogOut, Layers, Compass } from 'lucide-react';

export default function Navbar({
  currentUser,
  showMyPostsOnly,
  setShowMyPostsOnly,
  onOpenAuth,
  onOpenCreateIdea,
  onLogout,
  onToggleProfile,
  showProfileSection
}) {
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backgroundColor: 'rgba(11, 15, 25, 0.88)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-color)',
      padding: '14px 0'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Brand Logo */}
        <a 
          href="#explore"
          onClick={() => { setShowMyPostsOnly(false); }}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', textDecoration: 'none' }}
        >
          <div style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)'
          }}>
            <Rocket size={22} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#fff' }}>
                Founder<span style={{ color: '#818cf8' }}>Link</span>
              </span>
              <span style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                backgroundColor: 'rgba(99, 102, 241, 0.15)',
                color: '#a5b4fc',
                padding: '2px 8px',
                borderRadius: '9999px',
                border: '1px solid rgba(99, 102, 241, 0.3)'
              }}>
                ONE-PAGE CRUD
              </span>
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Co-founder Matching & Startup Ideas</div>
          </div>
        </a>

        {/* On-Page Section Nav Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <a
            href="#explore"
            onClick={() => setShowMyPostsOnly(false)}
            className="btn"
            style={{
              backgroundColor: !showMyPostsOnly && !showProfileSection ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
              color: !showMyPostsOnly && !showProfileSection ? '#818cf8' : 'var(--text-secondary)',
              border: !showMyPostsOnly && !showProfileSection ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
              padding: '8px 14px',
              fontSize: '0.88rem',
              textDecoration: 'none'
            }}
          >
            <Compass size={16} />
            Explore Ideas
          </a>

          {currentUser && (
            <a
              href="#explore"
              onClick={() => setShowMyPostsOnly(true)}
              className="btn"
              style={{
                backgroundColor: showMyPostsOnly ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                color: showMyPostsOnly ? '#818cf8' : 'var(--text-secondary)',
                border: showMyPostsOnly ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
                padding: '8px 14px',
                fontSize: '0.88rem',
                textDecoration: 'none'
              }}
            >
              <Layers size={16} />
              My Posts
            </a>
          )}

          {currentUser && (
            <button
              onClick={onToggleProfile}
              className="btn"
              style={{
                backgroundColor: showProfileSection ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                color: showProfileSection ? '#818cf8' : 'var(--text-secondary)',
                border: showProfileSection ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
                padding: '8px 14px',
                fontSize: '0.88rem'
              }}
            >
              <User size={16} />
              {showProfileSection ? 'Hide Profile' : 'My Profile'}
            </button>
          )}
        </nav>

        {/* Action Buttons & Auth State */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          
          <button 
            onClick={onOpenCreateIdea}
            className="btn btn-primary"
            style={{ fontSize: '0.88rem', padding: '8px 16px' }}
          >
            <PlusCircle size={16} />
            Post Idea
          </button>

          {!currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button 
                onClick={() => onOpenAuth('login')}
                className="btn btn-secondary"
                style={{ fontSize: '0.88rem', padding: '8px 14px' }}
              >
                Sign In
              </button>
              <button 
                onClick={() => onOpenAuth('register')}
                className="btn btn-secondary"
                style={{ fontSize: '0.88rem', padding: '8px 14px', backgroundColor: 'rgba(255,255,255,0.08)' }}
              >
                Create Account
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div 
                onClick={onToggleProfile}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-color)',
                  padding: '5px 12px 5px 6px',
                  borderRadius: '9999px',
                  cursor: 'pointer'
                }}
                title="Click to view/edit profile"
              >
                <img 
                  src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'} 
                  alt={currentUser.name} 
                  style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>
                  {currentUser.name.split(' ')[0]}
                </span>
              </div>

              <button 
                onClick={onLogout}
                className="btn btn-secondary btn-sm"
                title="Logout"
                style={{ padding: '8px 10px', color: 'var(--text-secondary)' }}
              >
                <LogOut size={15} />
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
