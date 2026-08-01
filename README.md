# Redux Toolkit Lab - Centralized State & Selector Optimization

A modern, high-performance React application built with Redux Toolkit, Reselect memoization, normalized entity adapters, and persistent storage.

## 🚀 Features

- **Centralized Redux Store**: Single source of truth for application state without prop drilling.
- **Normalized Entity Adapter**: Uses Redux Toolkit's `createEntityAdapter` to store entity state as `{ ids: [...], entities: { ... } }` for $O(1)$ lookups.
- **Reselect Memoized Selectors**: Demonstrates execution performance gains comparing raw selectors vs. `createSelector` memoized functions.
- **LocalStorage Persistence**: Auto-saves state changes to `localStorage` so added or deleted books remain saved across page refreshes.
- **Component Render Tracking**: Visual render-count badges (`Renders: N`) displaying component lifecycle efficiency.

---

## 🛠️ Tech Stack

- **React 18**
- **Redux Toolkit (`@reduxjs/toolkit`)**
- **React-Redux**
- **Reselect**
- **Vite**
- **Lucide Icons**

---

## 💻 Local Setup Instructions

1. Clone or open the project folder:
   ```bash
   cd redux-lab
   ```

2. Install dependencies (if Node.js is installed):
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

*(Alternatively, you can open `index.html` directly in any web browser to run the standalone app instantly with zero installation required).*

---

## 📤 How to Push to GitHub

1. Open terminal in the project directory:
   ```bash
   cd C:\Users\pande\.gemini\antigravity\scratch\redux-lab
   ```

2. Initialize Git and commit files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Redux Toolkit Lab"
   ```

3. Create a new repository on [GitHub](https://github.com/new).

4. Link and push to your GitHub repository:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/redux-lab.git
   git push -u origin main
   ```

---

## 🌐 How to Deploy to Vercel

### Option 1: Deploy via Vercel Dashboard (Recommended)
1. Go to [Vercel.com](https://vercel.com) and log in.
2. Click **"Add New..."** $\rightarrow$ **"Project"**.
3. Import your `redux-lab` GitHub repository.
4. Framework Preset: **Vite** (Build command: `npm run build`, Output directory: `dist`).
5. Click **Deploy**.

### Option 2: Deploy via Vercel CLI
```bash
npm install -g vercel
vercel
```
