import React from 'react';

const categoryLabels = {
  zen: '🧘 Zen',
  work: '💼 Work',
  ideas: '💡 Ideas',
  personal: '👤 Personal',
  reminders: '🔔 Reminder'
};

export default function NoteCard({ note, onDelete }) {
  const { _id, title, content, category, color, createdAt } = note;

  // Format dates beautifully
  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return 'Just now';
    }
  };

  // Convert hex color to custom translucent glow
  const cardStyle = {
    '--accent-primary': color || '#8fbc8f',
    '--card-accent-glow': color || '#8fbc8f'
  };

  return (
    <article 
      className="glass-panel note-card" 
      style={cardStyle}
      id={`note-card-${_id}`}
    >
      <div className="note-card-header">
        <span className={`badge badge-${category || 'zen'}`}>
          {categoryLabels[category] || '🧘 Zen'}
        </span>
      </div>

      <h3 className="note-card-title">{title}</h3>
      <p className="note-card-body">{content}</p>

      <div className="note-card-footer">
        <time dateTime={createdAt}>{formatDate(createdAt)}</time>
        <button 
          className="btn-delete" 
          onClick={() => onDelete(_id)}
          title="Delete Note"
          id={`btn-delete-${_id}`}
          aria-label="Delete note"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
        </button>
      </div>
    </article>
  );
}
