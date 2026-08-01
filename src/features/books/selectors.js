import { createSelector } from '@reduxjs/toolkit';
import { selectAllBooks } from './booksSlice';

// ----------------------------------------------------
// 1. UNMEMOIZED SELECTOR (Recalculates on EVERY Redux Action)
// ----------------------------------------------------
export const selectFilteredBooksUnmemoized = (state) => {
  const books = selectAllBooks(state);
  const search = (state.books.searchQuery || '').toLowerCase();
  const category = state.books.categoryFilter || 'all';
  const maxPrice = state.books.maxPriceFilter || 1000;
  const sort = state.books.sortBy || 'bookno';

  // Artificial CPU workload to simulate heavy calculations in large applications
  let sum = 0;
  for (let i = 0; i < 4000; i++) {
    sum += Math.sqrt(i);
  }

  let result = books.filter((book) => {
    const matchesSearch = !search || book.title.toLowerCase().includes(search) || String(book.bookno).includes(search);
    const matchesCategory = category === 'all' || book.category === category;
    const matchesPrice = book.price <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  if (sort === 'price') {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === 'title') {
    result.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    result.sort((a, b) => a.bookno - b.bookno);
  }

  return result;
};

// ----------------------------------------------------
// 2. MEMOIZED SELECTOR (Reselect createSelector)
// ----------------------------------------------------
export const selectFilteredBooksMemoized = createSelector(
  [
    selectAllBooks,
    (state) => state.books.searchQuery,
    (state) => state.books.categoryFilter,
    (state) => state.books.maxPriceFilter,
    (state) => state.books.sortBy
  ],
  (books, searchQuery, categoryFilter, maxPriceFilter, sortBy) => {
    const search = (searchQuery || '').toLowerCase();
    const category = categoryFilter || 'all';
    const maxPrice = maxPriceFilter || 1000;

    // Artificial CPU workload (only executes when inputs actually change!)
    let sum = 0;
    for (let i = 0; i < 4000; i++) {
      sum += Math.sqrt(i);
    }

    let result = books.filter((book) => {
      const matchesSearch = !search || book.title.toLowerCase().includes(search) || String(book.bookno).includes(search);
      const matchesCategory = category === 'all' || book.category === category;
      const matchesPrice = book.price <= maxPrice;
      return matchesSearch && matchesCategory && matchesPrice;
    });

    if (sortBy === 'price') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      result.sort((a, b) => a.bookno - b.bookno);
    }

    return result;
  }
);

// Derived Memoized Selector: Unique Categories
export const selectUniqueCategoriesMemoized = createSelector(
  [selectAllBooks],
  (books) => {
    const categories = new Set(books.map((b) => b.category || 'General'));
    return Array.from(categories);
  }
);

// Derived Memoized Selector: Book Inventory Summary Statistics
export const selectBookStatsMemoized = createSelector(
  [selectAllBooks],
  (books) => {
    const totalCount = books.length;
    const totalValue = books.reduce((acc, b) => acc + (b.price || 0), 0);
    const avgPrice = totalCount > 0 ? (totalValue / totalCount).toFixed(2) : 0;
    return { totalCount, totalValue, avgPrice };
  }
);
