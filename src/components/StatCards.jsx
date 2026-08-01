import React from 'react';
import { useSelector } from 'react-redux';
import { selectTotalPosts } from '../features/posts/postsSlice';
import { selectAllPlatforms } from '../features/platforms/platformsSlice';
import { selectTotalDrafts } from '../features/drafts/draftsSlice';
import { selectPerfState } from '../features/performance/perfSlice';
import { Database, Share2, FileText, Activity } from 'lucide-react';

export const StatCards = () => {
  const totalPosts = useSelector(selectTotalPosts);
  const platforms = useSelector(selectAllPlatforms);
  const totalDrafts = useSelector(selectTotalDrafts);
  const perf = useSelector(selectPerfState);

  const activePlatforms = platforms.filter(p => p.active).length;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
      <div className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ background: 'rgba(59, 130, 246, 0.15)', padding: '0.6rem', borderRadius: 'var(--radius)' }}>
          <Database size={20} color="var(--accent-blue)" />
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Normalized Posts</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{totalPosts} Entities</div>
        </div>
      </div>

      <div className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ background: 'rgba(16, 185, 129, 0.15)', padding: '0.6rem', borderRadius: 'var(--radius)' }}>
          <Share2 size={20} color="var(--accent-green)" />
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Active Channels</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{activePlatforms} / {platforms.length} Platforms</div>
        </div>
      </div>

      <div className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ background: 'rgba(245, 158, 11, 0.15)', padding: '0.6rem', borderRadius: 'var(--radius)' }}>
          <FileText size={20} color="var(--accent-amber)" />
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Auto-Saved Drafts</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{totalDrafts} Drafts</div>
        </div>
      </div>

      <div className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ background: 'rgba(139, 92, 246, 0.15)', padding: '0.6rem', borderRadius: 'var(--radius)' }}>
          <Activity size={20} color="var(--accent-purple)" />
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Compute Duration</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
            {(perf.isMemoizedMode ? perf.lastMemoizedDurationMs : perf.lastUnmemoizedDurationMs).toFixed(2)} ms
          </div>
        </div>
      </div>
    </div>
  );
};
