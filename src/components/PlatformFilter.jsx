import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectAllPlatforms,
  selectSelectedPlatformId,
  setSelectedPlatform,
  togglePlatformActive
} from '../features/platforms/platformsSlice';
import { selectPlatformStatsMemoized } from '../features/posts/selectors';
import { Filter, CheckCircle, Circle } from 'lucide-react';

export const PlatformFilter = () => {
  const dispatch = useDispatch();
  const selectedPlatformId = useSelector(selectSelectedPlatformId);
  const platformStats = useSelector(selectPlatformStatsMemoized);

  return (
    <div className="card">
      <div className="card-title">
        <Filter size={18} color="var(--accent-blue)" />
        <span>Platforms & Channels</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <button
          onClick={() => dispatch(setSelectedPlatform('all'))}
          className={`btn ${selectedPlatformId === 'all' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ justifyContent: 'space-between', textAlign: 'left' }}
        >
          <span>🌐 All Channels</span>
          <span className="badge badge-gray">All</span>
        </button>

        {platformStats.map((plat) => {
          const isSelected = selectedPlatformId === plat.id;

          return (
            <div
              key={plat.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justify: 'space-between',
                padding: '0.4rem 0.6rem',
                borderRadius: 'var(--radius)',
                background: isSelected ? 'rgba(59, 130, 246, 0.1)' : 'var(--bg-main)',
                border: `1px solid ${isSelected ? 'var(--accent-blue)' : 'var(--border-color)'}`
              }}
            >
              <button
                onClick={() => dispatch(setSelectedPlatform(plat.id))}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'inherit',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontWeight: isSelected ? 600 : 400,
                  fontSize: '0.875rem'
                }}
              >
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: plat.color }}></span>
                <span>{plat.name}</span>
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span className="badge badge-blue">{plat.postCount} posts</span>
                <button
                  onClick={() => dispatch(togglePlatformActive(plat.id))}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: plat.active ? 'var(--accent-green)' : 'var(--text-muted)' }}
                  title={plat.active ? 'Active channel' : 'Inactive channel'}
                >
                  {plat.active ? <CheckCircle size={16} /> : <Circle size={16} />}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
