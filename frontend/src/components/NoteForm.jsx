import React, { useState } from 'react';

const presetColors = [
  { hex: '#8fbc8f', name: 'Sage' },
  { hex: '#e59866', name: 'Terracotta' },
  { hex: '#af7ac5', name: 'Amethyst' },
  { hex: '#f8c471', name: 'Gold' },
  { hex: '#5dade2', name: 'Lagoon' }
];

export default function NoteForm({ onAddNote, isSubmitting }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('zen');
  const [color, setColor] = useState('#8fbc8f');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Field Validations
    if (!title.trim()) {
      setError('Please add a beautiful title to your note.');
      return;
    }
    if (!content.trim()) {
      setError('Please enter some thoughts inside the note content.');
      return;
    }
    if (title.length > 60) {
      setError('Title must be within 60 characters.');
      return;
    }

    const success = await onAddNote({
      title: title.trim(),
      content: content.trim(),
      category,
      color
    });

    if (success) {
      // Clear inputs upon successful save
      setTitle('');
      setContent('');
      setCategory('zen');
      setColor('#8fbc8f');
    }
  };

  return (
    <form 
      className="glass-panel" 
      style={{ padding: '2rem', display: 'grid', gap: '1.2rem' }}
      onSubmit={handleSubmit}
      id="note-creation-form"
    >
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 600 }}>
        Compose Thoughts
      </h2>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>⚠️ {error}</span>
        </div>
      )}

      <div>
        <label htmlFor="note-title">Title</label>
        <input 
          id="note-title"
          type="text" 
          placeholder="Title your thoughts..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={60}
          disabled={isSubmitting}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
          <span>Keep it short & meaningful</span>
          <span>{title.length}/60</span>
        </div>
      </div>

      <div>
        <label htmlFor="note-category">Category</label>
        <select 
          id="note-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          disabled={isSubmitting}
        >
          <option value="zen">🧘 Zen Workspace</option>
          <option value="work">💼 Professional Work</option>
          <option value="ideas">💡 Sudden Inspiration</option>
          <option value="personal">👤 Personal Journal</option>
          <option value="reminders">🔔 Important Reminder</option>
        </select>
      </div>

      <div>
        <label>Visual Accent Color</label>
        <div className="color-picker" role="radiogroup" aria-label="Visual Accent Color">
          {presetColors.map((c) => (
            <button
              key={c.hex}
              type="button"
              className={`color-option ${color === c.hex ? 'active' : ''}`}
              style={{ backgroundColor: c.hex }}
              onClick={() => setColor(c.hex)}
              title={c.name}
              aria-label={c.name}
              aria-checked={color === c.hex}
              disabled={isSubmitting}
            />
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="note-content">Note Content</label>
        <textarea 
          id="note-content"
          rows="5"
          placeholder="Write freely here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={isSubmitting}
        ></textarea>
      </div>

      <button 
        type="submit" 
        className="btn btn-primary"
        disabled={isSubmitting}
        id="btn-submit-note"
      >
        {isSubmitting ? (
          <>
            <span className="shimmer-element" style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '50%' }}></span>
            Archiving...
          </>
        ) : (
          <>
            <span>📝</span>
            Save Note
          </>
        )}
      </button>
    </form>
  );
}
