import React, { useRef, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { postLiked, postShared, deletePostAsync } from '../features/posts/postsSlice';
import { selectPlatformById } from '../features/platforms/platformsSlice';
import { ThumbsUp, Share2, Trash2, Edit3, Clock, Tag } from 'lucide-react';

// Memoized Post Card Component using React.memo
export const PostCard = React.memo(({ post, onEdit }) => {
  const dispatch = useDispatch();
  const platform = useSelector((state) => selectPlatformById(state, post.platformId));
  
  // Track component re-renders visually for performance demonstration
  const renderCountRef = useRef(0);
  renderCountRef.current += 1;
  
  const [pulseClass, setPulseClass] = useState('');

  useEffect(() => {
    setPulseClass('rerender-pulse');
    const timer = setTimeout(() => setPulseClass(''), 800);
    return () => clearTimeout(timer);
  }, [renderCountRef.current]);

  const handleLike = () => dispatch(postLiked(post.id));
  const handleShare = () => dispatch(postShared(post.id));
  const handleDelete = () => dispatch(deletePostAsync(post.id));

  return (
    <div className={`card ${pulseClass}`} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
      {/* Top Header info */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: platform?.color || '#3b82f6' }}></span>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            {platform?.name || 'General Platform'}
          </span>
          <span className={`badge ${post.status === 'published' ? 'badge-green' : 'badge-amber'}`}>
            {post.status}
          </span>
        </div>

        {/* Visual Re-Render Count Badge */}
        <div className="render-count-badge" title="Number of times this component re-rendered">
          Renders: {renderCountRef.current}
        </div>
      </div>

      {/* Content */}
      <div>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text-primary)' }}>
          {post.title}
        </h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
          {post.content}
        </p>
      </div>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
          <Tag size={12} color="var(--text-muted)" />
          {post.tags.map((t) => (
            <span key={t} className="badge badge-gray" style={{ fontSize: '0.7rem' }}>#{t}</span>
          ))}
        </div>
      )}

      {/* Footer controls & engagement actions */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button onClick={handleLike} className="btn btn-sm btn-secondary" title="Like Post">
            <ThumbsUp size={14} color="var(--accent-blue)" />
            <span>{post.likes}</span>
          </button>
          <button onClick={handleShare} className="btn btn-sm btn-secondary" title="Share Post">
            <Share2 size={14} color="var(--accent-green)" />
            <span>{post.shares}</span>
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <button onClick={() => onEdit(post)} className="btn btn-sm btn-secondary" title="Edit Post">
            <Edit3 size={14} />
          </button>
          <button onClick={handleDelete} className="btn btn-sm btn-danger" title="Delete Post">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
});
