/**
 * Zen Notes API Client Utility
 * Handles asynchronous communications with Express REST backend.
 */

const API_BASE = '/api/notes';

export const api = {
  /**
   * Fetches all note items from the Express backend
   * @returns {Promise<Object>} Response payload with list of notes
   */
  async fetchNotes() {
    try {
      const res = await fetch(API_BASE);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `Error ${res.status}: Failed to fetch notes`);
      }
      return data;
    } catch (err) {
      console.error('API Error in fetchNotes:', err.message);
      throw err;
    }
  },

  /**
   * Posts a new note item to the Express backend
   * @param {Object} note note data payload { title, content, category, color }
   * @returns {Promise<Object>} Response payload containing the newly created note
   */
  async createNote(note) {
    try {
      const res = await fetch(API_BASE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(note),
      });
      
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `Error ${res.status}: Failed to save note`);
      }
      return data;
    } catch (err) {
      console.error('API Error in createNote:', err.message);
      throw err;
    }
  },

  /**
   * Deletes a specific note item from the Express backend by ID
   * @param {String} id target note ID
   * @returns {Promise<Object>} Deletion response payload
   */
  async deleteNote(id) {
    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `Error ${res.status}: Failed to delete note`);
      }
      return data;
    } catch (err) {
      console.error('API Error in deleteNote:', err.message);
      throw err;
    }
  }
};
