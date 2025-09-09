## loopify (Spotify-inspired UI)

A frontend-only React app (Vite + React Router) that recreates a Spotify-like UI: sidebar navigation, top bar, home/search/library pages, and a bottom player bar. Uses plain CSS, no backend.

### Getting Started

Prerequisites:
- Node.js 18+ and npm

Install dependencies:
```bash
npm install
```

Run the dev server:
```bash
npm run dev
```

Open the printed URL in your browser (typically `http://localhost:5173`).

### Project Structure
```
src/
  App.jsx        # Routes and UI layout (Sidebar, Topbar, Player)
  App.css        # App-specific styles
  index.css      # Global styles and variables
  main.jsx       # App bootstrap with BrowserRouter
```

### Features
- Home grid with mock playlists
- Search page with input and genre tiles
- Library placeholder
- Sticky player bar with basic controls (UI-only)
- Responsive grid cards and tiles

### Notes
- This is UI-only; no audio playback or backend. You can wire in real data later.
