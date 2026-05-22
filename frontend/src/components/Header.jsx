import React from 'react';

export default function Header({ count, theme, onThemeChange }) {
  return (
    <header className="glass-panel header-card" id="app-header">
      <div className="header-brand">
        <span className="header-logo" role="img" aria-label="lotus logo">🧘</span>
        <div>
          <h1 className="header-title">Zen Notes</h1>
          <p className="header-subtitle">mindful capture workspace</p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '500' }}>
          Total Notes: <span style={{ color: 'var(--accent-primary)', fontWeight: '700', fontSize: '1.1rem' }}>{count}</span>
        </div>

        <div className="theme-toggles">
          <button 
            className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
            onClick={() => onThemeChange('light')}
            title="Light Zen Mode"
          >
            ☀️
          </button>
          <button 
            className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
            onClick={() => onThemeChange('dark')}
            title="Cosmic Indigo Mode"
          >
            🌙
          </button>
          <button 
            className={`theme-btn ${theme === 'sepia' ? 'active' : ''}`}
            onClick={() => onThemeChange('sepia')}
            title="Restful Sepia Mode"
          >
            📜
          </button>
        </div>
      </div>
    </header>
  );
}
