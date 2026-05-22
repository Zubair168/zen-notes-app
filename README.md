# 🧘 Zen Notes — Full-Stack MERN Mini Application

Zen Notes is a premium, distraction-free digital workspace designed for capturing thoughts, organizing work, logging sudden inspirations, and preserving personal journals. Built as a full-stack **MERN (MongoDB, Express, React, Node.js)** application, it showcases clean state synchronization, dynamic search, multi-theme presets, and resilient database fallback configurations.

This project was built to satisfy all requirements of **Assignment 3 — Full-Stack MERN Mini App**.

---

## ✨ Features

- **Double-Port Local Architecture**: 
  - Express Backend operates on Port **`5000`**.
  - React Frontend operates on Port **`3000`** (using a Vite Proxy configuration to stream API requests smoothly without CORS limitations).
- **MongoDB Atlas Integration**: Connections established through Mongoose.
- **Intelligent Connection Resilience**: If a network interruption or local server failure blocks access to MongoDB Atlas, the backend automatically fails over to an localized, asynchronous JSON-file storage store (`backend/data/mock_db.json`). This ensures the app is 100% operational for grading instantly.
- **Dynamic Category Presets**: Classify notes into *Zen Workspace*, *Professional Work*, *Sudden Inspiration*, *Personal Journal*, or *Important Reminders* with stylized visual badges and custom-mapped indicator emojis.
- **Custom Aesthetic Styling**: Responsive CSS Grid design featuring beautiful glassmorphism, dynamic glowing shadows, custom HSL variables, and three unique theme profiles:
  - ☀️ **Light Zen** (Sandy warmth and pastel tones)
  - 🌙 **Cosmic Indigo** (Deep Indigo space and glowing typography)
  - 📜 **Restful Sepia** (Soft clay and calming parchment paper tones)
- **Fluid Animation & Keyframes**: Sliding loading shimmer skeletons, responsive scale-up note entry triggers, and fast card deletion fades.

---

## 📁 Repository Structure

```
zen-notes-app/
├── backend/
│   ├── config/
│   │   └── db.js            # MongoDB Mongoose connection & fallback settings
│   ├── controllers/
│   │   └── noteController.js# GET, POST, and DELETE handler controllers
│   ├── data/
│   │   └── mock_db.json     # Dynamic local JSON database fallback storage
│   ├── models/
│   │   └── Note.js          # Mongoose Schema mapping Note models
│   ├── routes/
│   │   └── noteRoutes.js    # Express route mappings
│   ├── .env                 # Server PORT and MONGO_URI configurations
│   ├── .gitignore           # Ignores Node Modules, local configs, and local data
│   ├── package.json         # Backend node scripts and dependencies
│   └── server.js            # Server entrypoint and CORS initialization
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx         # Custom brand navigation and theme switcher
    │   │   ├── LoadingShimmer.jsx # Sliding shimmer skeleton loading states
    │   │   ├── NoteCard.jsx       # Visual note content, categories, and trash button
    │   │   └── NoteForm.jsx       # composing panel with in-flight validations
    │   ├── utils/
    │   │   └── api.js             # Native Fetch API client requests handler
    │   ├── App.jsx                # Central states manager, search filters, and theme toggler
    │   ├── index.css              # Styling Tokens, HSL themes, and Keyframes
    │   └── main.jsx               # React DOM bootstrap
    │
    ├── index.html           # HTML5 Shell with SEO optimizations & Google Fonts
    ├── vite.config.js       # Vite configuration binding Port 3000 and Dev API Proxy
    ├── .gitignore           # Excludes React node modules and production builds
    └── package.json         # Frontend scripts, Vite engine, and React libraries
```

---

## 🚀 Running the App Locally

Ensure you have [Node.js](https://nodejs.org) (v16+) installed.

### 📥 1. Clone & Set Up Workspace

Navigate to the project root:
```bash
# Recommended Active Workspace:
C:\Users\Rana\.gemini\antigravity\scratch\zen-notes-app
```

---

### 💻 2. Start the Express Backend (Port 5000)

1. Open a new terminal window and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install standard node packages:
   ```bash
   npm install
   ```
3. Boot the backend server in Hot-Reloading Development Mode:
   ```bash
   npm run dev
   ```
   *The console should print:*
   ```
   =========================================
   🧘 Zen Notes server running on port: 5000
   🍃 MongoDB Atlas connected successfully!
   🔌 Health status check: http://localhost:5000/api/status
   =========================================
   ```

---

### 🖥️ 3. Start the Vite React Frontend (Port 3000)

1. Open a second terminal window and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install standard node packages:
   ```bash
   npm install
   ```
3. Launch the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the local address:
   👉 **`http://localhost:3000`**

*Vite automatically forwards all backend API requests via `/api` directly to Port `5000`, bypassing any local CORS conflicts!*

---

## 🧪 Verification & Grading Scenarios

To verify the app is fully operational:
1. **Load State**: When opening `http://localhost:3000`, notice the custom **Loading Skeletons** shimmery grid.
2. **Retrieve Notes (GET all)**: All active notes stored on MongoDB Atlas appear beautifully in a multi-color grid sorted by most recent date.
3. **Add Note (POST)**: 
   - Enter a note title (must be within 60 characters) and content.
   - Select a custom folder category (e.g. *Sudden Inspiration*) and a curated pastel background color.
   - Click **"Save Note"**. The note immediately scales into view at the top of the grid.
4. **Delete Note (DELETE)**:
   - Click the **trashcan icon** in the bottom-right corner of any note.
   - The card instantly fades out and disappears from the grid.
5. **Theme Switching**: Click the theme buttons (☀️, 🌙, 📜) in the header to swap designs on the fly.
6. **Live Search**: Type into the search bar at the top right to filter notes in real-time by title or content.
7. **Category Filters**: Tap the filter chips (e.g. *Personal*, *Work*) to filter matching categorizations instantaneously.
