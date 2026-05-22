import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import NoteForm from './components/NoteForm';
import NoteCard from './components/NoteCard';
import LoadingShimmer from './components/LoadingShimmer';
import { api } from './utils/api';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filtering & Sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Theme Management
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('zen-theme') || 'light';
  });

  // Action Pending
  const [formSubmitting, setFormSubmitting] = useState(false);

  // Sync theme changes with body class
  useEffect(() => {
    const root = document.documentElement;
    root.className = ''; // Reset
    
    if (theme === 'dark') {
      root.classList.add('theme-dark');
    } else if (theme === 'sepia') {
      root.classList.add('theme-sepia');
    }
    
    localStorage.setItem('zen-theme', theme);
  }, [theme]);

  // Load notes on startup
  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await api.fetchNotes();
      if (result && result.data) {
        setNotes(result.data);
      }
    } catch (err) {
      setError('Could not connect to the Zen Notes API server. Please check if your backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  // Add Note Handler
  const handleAddNote = async (noteData) => {
    setFormSubmitting(true);
    setError('');
    try {
      const result = await api.createNote(noteData);
      if (result && result.data) {
        // Prepend new note to the list to keep sorted by date desc
        setNotes((prevNotes) => [result.data, ...prevNotes]);
        return true;
      }
      return false;
    } catch (err) {
      setError(err.message || 'Failed to archive note.');
      return false;
    } finally {
      setFormSubmitting(false);
    }
  };

  // Delete Note Handler
  const handleDeleteNote = async (id) => {
    setError('');
    
    // Optimistic UI update: fade it out locally first
    const originalNotes = [...notes];
    setNotes((prevNotes) => prevNotes.filter((n) => n._id !== id));

    try {
      await api.deleteNote(id);
    } catch (err) {
      setError(err.message || 'Failed to delete note. Restoring.');
      // Restore notes if API fails
      setNotes(originalNotes);
    }
  };

  // Client-side filtering logic
  const filteredNotes = notes.filter((note) => {
    const matchesSearch = 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesCategory = 
      activeCategory === 'all' || 
      note.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container">
      {/* Dynamic Header */}
      <Header 
        count={notes.length} 
        theme={theme} 
        onThemeChange={setTheme} 
      />

      <main className="main-layout">
        {/* Sidebar Compose Form */}
        <section aria-label="Compose New Note">
          <NoteForm 
            onAddNote={handleAddNote} 
            isSubmitting={formSubmitting} 
          />
        </section>

        {/* Notes Grid and Filtering */}
        <section aria-label="Notes Dashboard" style={{ display: 'grid', alignContent: 'start' }}>
          {/* Main Error Alert Banner */}
          {error && (
            <div className="alert alert-error" role="alert" id="api-alert-banner">
              <span>⚠️ <strong>Notice:</strong> {error}</span>
            </div>
          )}

          {/* Filtering dashboard controls */}
          <div className="filter-bar">
            <div className="search-wrapper">
              <input 
                type="text" 
                placeholder="🔍 Search notes by title or content..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                id="search-notes-input"
                aria-label="Search notes"
              />
            </div>
            
            <div className="category-filters" role="tablist" aria-label="Filter notes by Category">
              {['all', 'zen', 'work', 'ideas', 'personal', 'reminders'].map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`filter-chip ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                  id={`filter-chip-${cat}`}
                >
                  {cat === 'all' ? 'All Spaces' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Core Dynamic Content States */}
          {loading ? (
            <LoadingShimmer />
          ) : filteredNotes.length > 0 ? (
            <div className="notes-grid" id="notes-dashboard-grid">
              {filteredNotes.map((note) => (
                <NoteCard 
                  key={note._id} 
                  note={note} 
                  onDelete={handleDeleteNote} 
                />
              ))}
            </div>
          ) : (
            <div className="glass-panel empty-state" id="empty-state-banner">
              <div className="empty-icon">
                {activeCategory !== 'all' ? '🫙' : searchQuery ? '🔎' : '🧘'}
              </div>
              <h3 className="empty-title">
                {searchQuery ? 'No matches found' : 'Workspace is tranquil'}
              </h3>
              <p className="empty-text">
                {searchQuery 
                  ? 'We couldn\'t find any notes matching that search phrase. Try typing something else.' 
                  : activeCategory !== 'all' 
                  ? `There are no notes in the ${activeCategory} category yet.` 
                  : 'Your Zen notes board is clear. Compose a new thought on the left to start cataloging your mind.'
                }
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
