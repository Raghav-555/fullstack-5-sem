import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectIsMemoizedMode, toggleMemoizedMode } from '../features/performance/perfSlice';
import { Cpu, Database, Zap, Layers } from 'lucide-react';

export const Header = () => {
  const dispatch = useDispatch();
  const isMemoizedMode = useSelector(selectIsMemoizedMode);

  return (
    <header className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', borderLeft: '4px solid var(--accent-blue)' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
          <Layers size={22} color="var(--accent-blue)" />
          <h1 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Redux Toolkit Lab
          </h1>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Centralized State Management • Redux Toolkit Slices • Reselect Memoization
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--bg-main)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>
            <Zap size={16} color={isMemoizedMode ? 'var(--accent-green)' : 'var(--accent-amber)'} />
            <span>Selector Mode:</span>
          </div>
          <button
            onClick={() => dispatch(toggleMemoizedMode())}
            className={`btn btn-sm ${isMemoizedMode ? 'btn-success' : 'btn-secondary'}`}
            style={{ fontWeight: 600 }}
          >
            {isMemoizedMode ? '⚡ Memoized (Reselect)' : '⚠️ Unmemoized'}
          </button>
        </div>
      </div>
    </header>
  );
};
