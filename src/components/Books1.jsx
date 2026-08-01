import React, { useState, useRef } from "react";
import { useSelector } from "react-redux";
import { selectAllBooks } from "../features/books/booksSlice";
import { BookOpen } from "lucide-react";

export function Books1() {
  const books = useSelector(selectAllBooks);
  const [show, setShow] = useState(false);

  const renderCountRef = useRef(0);
  renderCountRef.current += 1;

  return (
    <div className="card" style={{ borderLeft: '4px solid var(--accent-blue)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <BookOpen size={18} color="var(--accent-blue)" />
          <h2 style={{ fontSize: '1rem', fontWeight: 600 }}>Books1 Component (Centralized Redux State)</h2>
        </div>
        <span className="render-count-badge">Renders: {renderCountRef.current}</span>
      </div>

      <button onClick={() => setShow(!show)} className="btn btn-sm btn-primary" style={{ marginBottom: '0.75rem' }}>
        {show ? "Hide Books" : "Show Books"}
      </button>

      {show && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {books.map((book) => (
            <div
              key={book.bookno}
              style={{
                background: 'var(--bg-main)',
                padding: '0.4rem 0.65rem',
                borderRadius: '4px',
                border: '1px solid var(--border-color)',
                fontSize: '0.875rem',
                display: 'flex',
                justify: 'space-between'
              }}
            >
              <span><strong>#{book.bookno}</strong> {book.title}</span>
              <span className="badge badge-green">₹{book.price}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Books1;
