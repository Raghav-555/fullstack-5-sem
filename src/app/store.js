import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "../features/books/booksSlice";
import perfReducer from "../features/performance/perfSlice";

export const store = configureStore({
  reducer: {
    books: booksReducer,
    performance: perfReducer
  },
});

store.subscribe(() => {
  try {
    const state = store.getState();
    if (state.books && state.books.entities) {
      const booksList = Object.values(state.books.entities);
      localStorage.setItem("redux_books_state", JSON.stringify(booksList));
    }
  } catch (e) {}
});
