const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a note title'],
    trim: true,
    maxlength: [60, 'Title cannot exceed 60 characters']
  },
  content: {
    type: String,
    required: [true, 'Please add note content'],
    trim: true
  },
  category: {
    type: String,
    enum: ['personal', 'work', 'ideas', 'zen', 'reminders'],
    default: 'zen'
  },
  color: {
    type: String,
    default: '#8fbc8f' // Default soothing sage green color
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Note', NoteSchema);
