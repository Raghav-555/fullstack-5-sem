import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectPerfState, clearPerfLogs } from '../features/performance/perfSlice';
import { Activity, Zap, Trash2, ShieldCheck, AlertTriangle } from 'lucide-react';

export const PerformancePanel = () => {
  const dispatch = useDispatch();
  const perf = useSelector(selectPerfState);

  return (
    <div className="card">
      <div className="card-title" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={18} color="var(--accent-purple)" />
          <span>Reselect Benchmark Logs</span>
        </div>
        <button
          onClick={() => dispatch(clearPerfLogs())}
          className="btn btn-sm btn-secondary"
          title="Clear execution log"
        >
          <Trash2 size={12} />
        </button>
      </div>

      {/* Mode Comparison Indicator */}
      <div
        style={{
          padding: '0.65rem',
          borderRadius: 'var(--radius)',
          background: perf.isMemoizedMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
          border: `1px solid ${perf.isMemoizedMode ? 'var(--accent-green)' : 'var(--accent-amber)'}`,
          marginBottom: '0.75rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}
      >
        {perf.isMemoizedMode ? (
          <ShieldCheck size={18} color="var(--accent-green)" />
        ) : (
          <AlertTriangle size={18} color="var(--accent-amber)" />
        )}
        <div style={{ fontSize: '0.8rem' }}>
          <strong>Mode:</strong> {perf.isMemoizedMode ? 'Reselect createSelector (Cached)' : 'Raw Unmemoized Function'}<br />
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
            {perf.isMemoizedMode
              ? 'Derived state is calculated only when state inputs change reference.'
              : 'Derived state recalculates on EVERY single Redux action dispatch!'}
          </span>
        </div>
      </div>

      {/* Log Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: '220px', overflowY: 'auto' }}>
        {perf.logHistory.length === 0 ? (
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', padding: '0.8rem' }}>
            No calculations logged yet.
          </div>
        ) : (
          perf.logHistory.map((log) => (
            <div
              key={log.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justify: 'space-between',
                padding: '0.35rem 0.6rem',
                borderRadius: '4px',
                background: 'var(--bg-main)',
                border: '1px solid var(--border-color)',
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span className={`badge ${log.type === 'MEMOIZED' ? 'badge-green' : 'badge-amber'}`}>
                  {log.type}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>{log.time}</span>
              </div>
              <div style={{ fontWeight: 600, color: log.durationMs > 1 ? 'var(--accent-amber)' : 'var(--accent-green)' }}>
                {log.durationMs} ms
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
