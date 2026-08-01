import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Database, Code, Eye } from 'lucide-react';

export const StateInspector = () => {
  const [activeTab, setActiveTab] = useState('posts');
  const postsState = useSelector((state) => state.posts);
  const platformsState = useSelector((state) => state.platforms);
  const draftsState = useSelector((state) => state.drafts);

  let currentTargetState = postsState;
  if (activeTab === 'platforms') currentTargetState = platformsState;
  if (activeTab === 'drafts') currentTargetState = draftsState;

  // Extract normalized entity properties
  const normalizedSummary = {
    slice: activeTab,
    ids: currentTargetState.ids || [],
    entitiesCount: Object.keys(currentTargetState.entities || {}).length,
    entities: currentTargetState.entities || {}
  };

  return (
    <div className="card">
      <div className="card-title" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Database size={18} color="var(--accent-green)" />
          <span>Redux State Inspector</span>
        </div>
        <span className="badge badge-green">Normalized O(1)</span>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.35rem', marginBottom: '0.75rem' }}>
        {['posts', 'platforms', 'drafts'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`btn btn-sm ${activeTab === tab ? 'btn-primary' : 'btn-secondary'}`}
            style={{ textTransform: 'capitalize' }}
          >
            {tab} Slice
          </button>
        ))}
      </div>

      {/* JSON Viewer showing normalized entities */}
      <div className="json-viewer">
        <pre>{JSON.stringify(normalizedSummary, null, 2)}</pre>
      </div>

      <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        💡 <strong>State Normalization Concept:</strong> Notice how data is stored as a lookup table (<code>entities</code> by ID) and a sequence array (<code>ids</code>), preventing duplicate data and nested object cloning.
      </div>
    </div>
  );
};
