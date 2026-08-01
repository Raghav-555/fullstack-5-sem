import React, { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setSearchQuery,
  setStatusFilter,
  setSelectedTag,
  setSortBy,
  selectSearchQuery,
  selectStatusFilter,
  selectSelectedTag,
  selectSortBy,
  selectPostsStatus,
  triggerUnrelatedUpdate
} from '../features/posts/postsSlice';
import {
  selectFilteredPostsMemoized,
  selectFilteredPostsUnmemoized,
  selectUniqueTagsMemoized
} from '../features/posts/selectors';
import { selectIsMemoizedMode, recordSelectorCompute } from '../features/performance/perfSlice';
import { PostCard } from './PostCard';
import { Search, Plus, RefreshCw, AlertCircle, Sparkles } from 'lucide-react';

export const PostList = ({ onOpenCreateModal, onOpenEditModal }) => {
  const dispatch = useDispatch();

  const isMemoizedMode = useSelector(selectIsMemoizedMode);
  const searchQuery = useSelector(selectSearchQuery);
  const statusFilter = useSelector(selectStatusFilter);
  const selectedTag = useSelector(selectSelectedTag);
  const sortBy = useSelector(selectSortBy);
  const postsStatus = useSelector(selectPostsStatus);
  const availableTags = useSelector(selectUniqueTagsMemoized);

  // Measure selector computation duration
  const startTime = performance.now();
  const filteredPosts = useSelector(isMemoizedMode ? selectFilteredPostsMemoized : selectFilteredPostsUnmemoized);
  const durationMs = performance.now() - startTime;

  // Record metrics in performance slice
  React.useEffect(() => {
    dispatch(recordSelectorCompute({
      isMemoized: isMemoizedMode,
      durationMs,
      itemSize: filteredPosts.length
    }));
  }, [isMemoizedMode, durationMs, filteredPosts.length, dispatch]);

  const listRenderCount = useRef(0);
  listRenderCount.current += 1;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Controls & Filter Bar */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <h2 className="card-title" style={{ margin: 0 }}>Social Feed Posts</h2>
            <span className="render-count-badge">List Renders: {listRenderCount.current}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              onClick={() => dispatch(triggerUnrelatedUpdate())}
              className="btn btn-sm btn-secondary"
              title="Dispatches an unrelated state action to demonstrate memoization caching"
            >
              <RefreshCw size={14} />
              <span>Trigger Unrelated Action</span>
            </button>
            <button onClick={onOpenCreateModal} className="btn btn-sm btn-primary">
              <Plus size={16} />
              <span>New Post</span>
            </button>
          </div>
        </div>

        {/* Filter Rows */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem' }}>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              className="input"
              style={{ paddingLeft: '2rem' }}
            />
            <Search size={14} color="var(--text-muted)" style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)' }} />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => dispatch(setStatusFilter(e.target.value))}
            className="select"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="scheduled">Scheduled</option>
          </select>

          <select
            value={selectedTag}
            onChange={(e) => dispatch(setSelectedTag(e.target.value))}
            className="select"
          >
            <option value="all">All Tags</option>
            {availableTags.map((tag) => (
              <option key={tag} value={tag}>#{tag}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
            className="select"
          >
            <option value="newest">Newest First</option>
            <option value="likes">Most Liked</option>
            <option value="title">Alphabetical</option>
          </select>
        </div>
      </div>

      {/* Loading state indicator */}
      {postsStatus === 'loading' && (
        <div className="card" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
          <RefreshCw size={24} className="rerender-pulse" style={{ marginBottom: '0.5rem', color: 'var(--accent-blue)' }} />
          <div>Simulating Async Thunk loading state...</div>
        </div>
      )}

      {/* Posts Feed */}
      {filteredPosts.length === 0 && postsStatus !== 'loading' ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
          <AlertCircle size={24} style={{ marginBottom: '0.5rem' }} />
          <div>No posts match the selected filter criteria.</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} onEdit={onOpenEditModal} />
          ))}
        </div>
      )}
    </div>
  );
};
