# Wandertales — Frontend Prototype

Wandertales is a social travel and tour planning platform designed for travelers and certified local guides across Bangladesh. This repository contains the complete frontend prototype built with **React**, **TypeScript**, and **Tailwind CSS**.

---

## Features Included

- **Landing / Welcome Page**: Introduction and authentication access.
- **Home Feed**: Travel posts with priority filters (High Priority, Safety Alerts, Budget-Friendly, Trending) and profile feed filtering.
- **AI Travel Guide (WanderBot)**: Interactive chatbot providing custom itineraries, budget breakdowns, precautions, and emergency contacts.
- **Post Creation**: Dedicated forms for publishing detailed **Travel Experiences** (with photo/video attachments, safety notes, priority tags) or quick **Travel Memories**.
- **User Profiles**: Distinct **Local Guide** vs **Tourist** badges, follow/unfollow actions, posts history, and chronological memories timeline.
- **Search People**: Discover and connect with fellow travelers and native guides.
- **Travel Buddies**: Board to find and post companion requests for upcoming trips.
- **Destination Reviews**: Multi-factor 6-criteria rating system (Transportation, Accommodation, Food, Safety, Cleanliness, Overall).
- **Collections & Bookmarks**: Organize saved posts into themed trip folders.
- **Safety & Emergency Directory**: Regional tourist police and medical emergency numbers with hazard precautions.
- **Django Admin Moderation Dashboard**: Staff console for reviewing reported posts and abusive accounts.

---

## Getting Started & Running Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher) installed on your system.

### Installation & Run

1. Open your terminal in the project directory:
   ```bash
   cd wander-tales
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

---

## Build for Production

To create an optimized production build in the `dist/` folder:
```bash
npm run build
```
