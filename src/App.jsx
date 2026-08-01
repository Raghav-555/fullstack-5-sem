import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Books1 } from "./components/Books1";
import { Books2 } from "./components/Books2";
import {
  selectAllBooks,
  setSearchQuery,
  setCategoryFilter,
  triggerUnrelatedUpdate,
  addBook,
  removeBook,
  addBookAsync,
  deleteBookAsync
} from "./features/books/booksSlice";
import {
  selectFilteredBooksMemoized,
  selectFilteredBooksUnmemoized
} from "./features/books/selectors";
import { selectIsMemoizedMode, toggleMemoizedMode, recordSelectorCompute } from "./features/performance/perfSlice";
import { BookCard } from "./components/BookCard";
import { StateInspector } from "./components/StateInspector";
import { PerformancePanel } from "./components/PerformancePanel";
import { Plus, RefreshCw, Zap, Layers } from "lucide-react";

export function App() {
  const dispatch = useDispatch();
  const isMemoizedMode = useSelector(selectIsMemoizedMode);
  const booksState = useSelector((state) => state.books);
  const totalBooksCount = useSelector(selectAllBooks).length;

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Programming");
  const [showModal, setShowModal] = useState(false);

  // Selector execution time
  const t0 = performance.now();
  const filteredBooks = useSelector(isMemoizedMode ? selectFilteredBooksMemoized : selectFilteredBooksUnmemoized);
  const durationMs = performance.now() - t0;

  React.useEffect(() => {
    dispatch(recordSelectorCompute({
      isMemoized: isMemoizedMode,
      durationMs,
      itemSize: filteredBooks.length
    }));
  }, [isMemoizedMode, durationMs, filteredBooks.length, dispatch]);

  const handleAddBook = (e) => {
    e.preventDefault();
    if (!title || !price) return;
    const newBookObj = {
      bookno: Math.floor(Math.random() * 9000) + 1000,
      title,
      price: Number(price),
      category
    };
    dispatch(addBook(newBookObj));
    setShowModal(false);
    setTitle(""); setPrice("");
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", borderLeft: "4px solid var(--accent-blue)" }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Layers size={20} color="var(--accent-blue)" />
            <h1 style={{ fontSize: "1.2rem", fontWeight: 700 }}>Redux Toolkit Lab</h1>
          </div>
          <p style={{ fontSize: "0.825rem", color: "var(--text-secondary)" }}>
            Centralized Books State • Redux Toolkit Slices • Selector Optimization
          </p>
        </div>
        <button
          onClick={() => dispatch(toggleMemoizedMode())}
          className={`btn ${isMemoizedMode ? "btn-success" : "btn-secondary"}`}
        >
          {isMemoizedMode ? "⚡ Selector Mode: MEMOIZED (Reselect)" : "⚠️ Selector Mode: UNMEMOIZED"}
        </button>
      </header>

      {/* Metrics Bar */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
        <div className="card" style={{ padding: "0.8rem 1rem" }}>
          <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>Normalized Book Entities</span>
          <div style={{ fontSize: "1.2rem", fontWeight: 700 }}>{totalBooksCount} Books</div>
        </div>
        <div className="card" style={{ padding: "0.8rem 1rem" }}>
          <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>Selector Compute Time</span>
          <div style={{ fontSize: "1.2rem", fontWeight: 700, fontFamily: "var(--font-mono)" }}>{durationMs.toFixed(2)} ms</div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Left Column: Drive Experiment Components (Books1 & Books2) */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-secondary)" }}>Classroom Experiment Drive Components</div>
          <Books1 />
          <Books2 />
        </div>

        {/* Center Feed */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div className="card" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "space-between" }}>
            <input
              type="text"
              placeholder="Search books by title or #id..."
              value={booksState.searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              className="input"
              style={{ maxWidth: "240px" }}
            />
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <button onClick={() => dispatch(triggerUnrelatedUpdate())} className="btn btn-sm btn-secondary" title="Trigger unrelated action to demonstrate memoization">⚡ Unrelated Redux Action</button>
              <button onClick={() => setShowModal(true)} className="btn btn-sm btn-primary">+ Add Book</button>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {filteredBooks.map((book) => (
              <div key={book.bookno} className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.2rem" }}>
                    <span className="badge badge-blue">#{book.bookno}</span>
                    <h3 style={{ fontSize: "0.95rem", fontWeight: 600 }}>{book.title}</h3>
                    <span className="badge badge-gray">{book.category || "General"}</span>
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Price: <strong style={{ color: "var(--accent-green)" }}>₹{book.price}</strong></div>
                </div>
                <button onClick={() => dispatch(removeBook(book.bookno))} className="btn btn-sm btn-danger">Delete</button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Performance & State Inspector */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <PerformancePanel />
          <StateInspector />
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>Add New Book (Async Thunk)</h2>
            <form onSubmit={handleAddBook} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <input type="text" placeholder="Book Title" required value={title} onChange={(e) => setTitle(e.target.value)} className="input" />
              <input type="number" placeholder="Price (₹)" required value={price} onChange={(e) => setPrice(e.target.value)} className="input" />
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="select">
                <option value="Programming">Programming</option>
                <option value="Web Development">Web Development</option>
                <option value="Software Engineering">Software Engineering</option>
              </select>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Add Book</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
