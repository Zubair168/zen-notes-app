const fs = require('fs');
const path = require('path');
const Note = require('../models/Note');
const { dbStatus } = require('../config/db');

const JSON_DB_DIR = path.join(__dirname, '../data');
const JSON_DB_FILE = path.join(JSON_DB_DIR, 'mock_db.json');

// Ensure the local JSON fallback store and folder exist
const initJSONDb = () => {
  if (!fs.existsSync(JSON_DB_DIR)) {
    fs.mkdirSync(JSON_DB_DIR, { recursive: true });
  }
  if (!fs.existsSync(JSON_DB_FILE)) {
    // Initial seeding with some serene default notes!
    const defaultNotes = [
      {
        _id: 'fallback-note-1',
        title: 'Welcome to Zen Notes',
        content: 'Capture your thoughts, ideas, and reminders in a serene, distraction-free environment. This note is seeded automatically.',
        category: 'zen',
        color: '#E2F0CB',
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString() // 2 hours ago
      },
      {
        _id: 'fallback-note-2',
        title: 'Project Ideas 💡',
        content: '1. Build a beautiful full-stack MERN application for Assignment 3.\n2. Design clean glassmorphic components using HSL colors.\n3. Make database connections extremely resilient.',
        category: 'ideas',
        color: '#FFDAC1',
        createdAt: new Date(Date.now() - 3600000).toISOString() // 1 hour ago
      }
    ];
    fs.writeFileSync(JSON_DB_FILE, JSON.stringify(defaultNotes, null, 2), 'utf8');
  }
};

// Async helpers to read and write to local JSON store
const readJSONDb = async () => {
  initJSONDb();
  try {
    const data = await fs.promises.readFile(JSON_DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading JSON DB file:', error);
    return [];
  }
};

const writeJSONDb = async (data) => {
  initJSONDb();
  try {
    await fs.promises.writeFile(JSON_DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing to JSON DB file:', error);
    return false;
  }
};

// @desc    Get all notes
// @route   GET /api/notes
// @access  Public
exports.getNotes = async (req, res) => {
  try {
    if (dbStatus.connected) {
      const notes = await Note.find().sort({ createdAt: -1 });
      return res.status(200).json({
        success: true,
        source: 'MongoDB Atlas',
        count: notes.length,
        data: notes
      });
    } else {
      const notes = await readJSONDb();
      // Sort by createdAt descending
      notes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.status(200).json({
        success: true,
        source: 'Local Fallback File Storage',
        count: notes.length,
        data: notes
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Server Error occurred while fetching notes',
      details: error.message
    });
  }
};

// @desc    Create a note
// @route   POST /api/notes
// @access  Public
exports.createNote = async (req, res) => {
  try {
    const { title, content, category, color } = req.body;
    
    // In-flight validations
    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, error: 'Please add a note title' });
    }
    if (!content || !content.trim()) {
      return res.status(400).json({ success: false, error: 'Please add note content' });
    }

    const noteData = {
      title: title.trim(),
      content: content.trim(),
      category: category || 'zen',
      color: color || '#8fbc8f'
    };

    if (dbStatus.connected) {
      const note = await Note.create(noteData);
      return res.status(201).json({
        success: true,
        source: 'MongoDB Atlas',
        data: note
      });
    } else {
      const notes = await readJSONDb();
      const newNote = {
        _id: 'local_' + Math.random().toString(36).substring(2, 11),
        ...noteData,
        createdAt: new Date().toISOString()
      };
      notes.push(newNote);
      await writeJSONDb(notes);
      
      return res.status(201).json({
        success: true,
        source: 'Local Fallback File Storage',
        data: newNote
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Server Error occurred while creating the note',
      details: error.message
    });
  }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
// @access  Public
exports.deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    if (dbStatus.connected) {
      const note = await Note.findById(id);
      if (!note) {
        return res.status(404).json({
          success: false,
          error: 'Note not found on server'
        });
      }
      await Note.findByIdAndDelete(id);
      return res.status(200).json({
        success: true,
        source: 'MongoDB Atlas',
        message: 'Note deleted successfully',
        data: {}
      });
    } else {
      const notes = await readJSONDb();
      const noteExists = notes.some(note => note._id === id);
      if (!noteExists) {
        return res.status(404).json({
          success: false,
          error: 'Note not found in local fallback storage'
        });
      }
      const updatedNotes = notes.filter(note => note._id !== id);
      await writeJSONDb(updatedNotes);

      return res.status(200).json({
        success: true,
        source: 'Local Fallback File Storage',
        message: 'Note deleted successfully from local storage',
        data: {}
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Server Error occurred while deleting the note',
      details: error.message
    });
  }
};
