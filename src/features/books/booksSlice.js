import { createSlice, createEntityAdapter, createAsyncThunk } from "@reduxjs/toolkit";

// Normalized Books Entity Adapter
export const booksAdapter = createEntityAdapter({
  selectId: (book) => book.bookno,
  sortComparer: (a, b) => a.bookno - b.bookno,
});

// Initial state data from your classroom experiment drive code
const initialBooks = [
  {
    bookno: 101,
    title: "Python Programming",
    price: 450,
    category: "Programming",
    author: "Guido van Rossum",
    inStock: true,
    rating: 4.8
  },
  {
    bookno: 102,
    title: "React JS",
    price: 550,
    category: "Web Development",
    author: "Dan Abramov",
    inStock: true,
    rating: 4.9
  },
  {
    bookno: 103,
    title: "Java Programming",
    price: 650,
    category: "Software Engineering",
    author: "James Gosling",
    inStock: true,
    rating: 4.7
  }
];

// Async Thunks for simulated API CRUD actions
export const fetchBooksAsync = createAsyncThunk("books/fetchBooksAsync", async () => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return initialBooks;
});

export const addBookAsync = createAsyncThunk("books/addBookAsync", async (newBook) => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return {
    bookno: Date.now() % 10000,
    inStock: true,
    rating: 4.5,
    ...newBook
  };
});

export const deleteBookAsync = createAsyncThunk("books/deleteBookAsync", async (bookno) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return bookno;
});

const getPersistedBooks = () => {
  try {
    const saved = localStorage.getItem("redux_books_state");
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error("Error loading persisted books:", e);
  }
  return initialBooks;
};

const baseInitialState = booksAdapter.getInitialState({
  status: "idle",
  searchQuery: "",
  categoryFilter: "all",
  maxPriceFilter: 1000,
  sortBy: "bookno",
  unrelatedCounter: 0
});

const initialState = booksAdapter.setAll(baseInitialState, getPersistedBooks());

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setCategoryFilter(state, action) {
      state.categoryFilter = action.payload;
    },
    setMaxPriceFilter(state, action) {
      state.maxPriceFilter = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    triggerUnrelatedUpdate(state) {
      state.unrelatedCounter += 1;
    },
    // Synchronous Redux Actions
    addBook: booksAdapter.addOne,
    updateBook: booksAdapter.updateOne,
    removeBook: booksAdapter.removeOne
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooksAsync.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchBooksAsync.fulfilled, (state, action) => {
        state.status = "succeeded";
        booksAdapter.setAll(state, action.payload);
      })
      .addCase(addBookAsync.fulfilled, (state, action) => {
        booksAdapter.addOne(state, action.payload);
      })
      .addCase(deleteBookAsync.fulfilled, (state, action) => {
        booksAdapter.removeOne(state, action.payload);
      });
  }
});

export const {
  setSearchQuery,
  setCategoryFilter,
  setMaxPriceFilter,
  setSortBy,
  triggerUnrelatedUpdate,
  addBook,
  updateBook,
  removeBook
} = booksSlice.actions;

// Base Selectors
export const {
  selectAll: selectAllBooks,
  selectById: selectBookById,
  selectIds: selectBookIds,
  selectTotal: selectTotalBooks
} = booksAdapter.getSelectors((state) => state.books);

export default booksSlice.reducer;
