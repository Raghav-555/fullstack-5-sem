# Redux Toolkit Lab: Centralized State Management & Selector Optimization

An end-to-end, high-performance React application demonstrating **Centralized State Management** using **Redux Toolkit**, **State Normalization (`createEntityAdapter`)**, **Selector Optimization (`createSelector` / Reselect)**, and persistent state storage.

---

## 📑 Table of Contents

- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [Project Architecture](#-project-architecture)
- [Core Code Implementation](#-core-code-implementation)
- [Classroom Experiment Objectives](#-classroom-experiment-objectives)
- [Local Setup & Running](#-local-setup--running)
- [Push to GitHub](#-push-to-github)
- [Deploy to Vercel](#-deploy-to-vercel)

---

## 🎯 Project Overview

In complex frontend applications, managing state across deeply nested components leads to tight coupling, prop drilling, and unnecessary re-renders. 

This repository implements a **Centralized Redux Store** acting as a single source of truth for managing books data. It eliminates prop drilling between independent components (`Books1` and `Books2`), normalizes state into indexed lookup tables (`ids` arrays and `entities` maps), and utilizes memoized selectors to optimize calculation times.

---

## ✨ Key Features

1. **Centralized Global Store**: Manages application data globally without passing props through intermediate components.
2. **State Normalization**: Uses `createEntityAdapter` to store state in `$O(1)$` lookup tables (`{ ids: [...], entities: { ... } }`).
3. **Reselect Memoization**: Compares raw selector evaluation against memoized `createSelector` execution to cache derived data.
4. **LocalStorage Persistence**: Auto-saves state mutations so added or deleted items remain saved across page refreshes.
5. **Component Render Badges**: Includes visual render counters (`Renders: N`) to verify component update behavior.
6. **Zero-Install Standalone Option**: Includes a self-contained `index.html` file that can be opened directly in any web browser without Node.js installation.

---

## 📂 Project Architecture

```
redux-lab/
├── index.html                   # Standalone browser executable & Vite HTML root
├── package.json                 # Node dependencies & build scripts
├── vite.config.js               # Vite development server configuration
├── vercel.json                  # Vercel deployment route rewrite config
├── README.md                    # Project documentation
└── src/
    ├── main.jsx                 # React root & Redux Provider initialization
    ├── App.jsx                  # Main dashboard layout
    ├── index.css                # Clean, crisp light theme styles
    ├── app/
    │   └── store.js             # Redux store configuration & LocalStorage subscription
    ├── features/
    │   └── books/
    │       ├── booksSlice.js    # Redux slice with initial books data ([101, 102, 103])
    │       └── selectors.js     # Reselect memoized selector functions
    └── components/
        ├── Books1.jsx           # Component 1 reading global books state
        ├── Books2.jsx           # Component 2 reading global books state (Zero Prop Drilling)
        ├── StateInspector.jsx   # Live Redux Normalized State Tree inspector
        └── PerformancePanel.jsx # Reselect compute duration log monitor
```

---

## 💻 Core Code Implementation

### 1. Redux Store Configuration (`src/app/store.js`)
```javascript
import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "../features/books/booksSlice";
import perfReducer from "../features/performance/perfSlice";

export const store = configureStore({
  reducer: {
    books: booksReducer,
    performance: perfReducer
  },
});

// Auto-save store updates to localStorage
store.subscribe(() => {
  try {
    const state = store.getState();
    if (state.books && state.books.entities) {
      const booksList = Object.values(state.books.entities);
      localStorage.setItem("redux_books_state", JSON.stringify(booksList));
    }
  } catch (e) {
    console.error("LocalStorage save error:", e);
  }
});
```

### 2. Normalized Redux Slice (`src/features/books/booksSlice.js`)
```javascript
import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";

export const booksAdapter = createEntityAdapter({
  selectId: (book) => book.bookno,
  sortComparer: (a, b) => a.bookno - b.bookno,
});

const initialBooks = [
  { bookno: 101, title: "Python Programming", price: 450, category: "Programming" },
  { bookno: 102, title: "React JS", price: 550, category: "Web Development" },
  { bookno: 103, title: "Java Programming", price: 650, category: "Software Engineering" }
];

const baseInitialState = booksAdapter.getInitialState({
  searchQuery: "",
  categoryFilter: "all",
  sortBy: "bookno"
});

const initialState = booksAdapter.setAll(baseInitialState, getPersistedBooks());

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    addBook: booksAdapter.addOne,
    removeBook: booksAdapter.removeOne,
    setSearchQuery(state, action) { state.searchQuery = action.payload; }
  }
});

export const { addBook, removeBook, setSearchQuery } = booksSlice.actions;
export default booksSlice.reducer;
```

### 3. Memoized Selector (`src/features/books/selectors.js`)
```javascript
import { createSelector } from '@reduxjs/toolkit';
import { selectAllBooks } from './booksSlice';

export const selectFilteredBooksMemoized = createSelector(
  [
    selectAllBooks,
    (state) => state.books.searchQuery,
    (state) => state.books.categoryFilter,
    (state) => state.books.sortBy
  ],
  (books, searchQuery, categoryFilter, sortBy) => {
    const search = searchQuery.toLowerCase();
    return books.filter((book) => {
      const matchesSearch = !search || book.title.toLowerCase().includes(search);
      const matchesCategory = categoryFilter === 'all' || book.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }
);
```

---

## 🎓 Classroom Experiment Objectives

| Experiment Objective | Technical Solution Implemented |
| :--- | :--- |
| **Centralized Global State** | Integrated Redux Toolkit `<Provider store={store}>` at root level. |
| **Eliminate Prop Drilling** | `<Books1 />` and `<Books2 />` directly access state via `useSelector`. |
| **State Normalization** | Entity management via `createEntityAdapter` (`ids` array & `entities` map). |
| **Selector Optimization** | Memoized computation with `createSelector` preventing redundant re-evaluations. |
| **State Persistence** | Synchronized state with browser `localStorage` across page reloads. |

---

## 🚀 Local Setup & Running

### Option A: Standalone Browser Launch (Instant / Zero-Install)
Double-click `index.html` or open `index.html` directly in any web browser (Chrome, Edge, Firefox). It runs instantly via CDN bundles with no npm install required!

### Option B: Vite Dev Server
```bash
# 1. Install dependencies
npm install

# 2. Start local server
npm run dev
```

---

## 📤 Push to GitHub

1. Create a new repository on [GitHub](https://github.com/new) named `redux-lab`.
2. Open terminal in the project directory:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/redux-lab.git
   git branch -M main
   git push -u origin main
   ```

---

## 🌐 Deploy to Vercel

1. Log in to [Vercel](https://vercel.com).
2. Click **"Add New..."** → **"Project"**.
3. Import your **`redux-lab`** GitHub repository.
4. Click **Deploy**. Vercel will automatically build and publish your site!

---

## 📄 License

Distributed under the MIT License.
