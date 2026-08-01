import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectAllDrafts, deleteDraft } from '../features/drafts/draftsSlice';
import { addPostAsync } from '../features/posts/postsSlice';
import { FileText, Send, Trash2 } from 'lucide-react';

export const DraftManager = () => {
  const dispatch = useDispatch();
  const drafts = useSelector(selectAllDrafts);

  const handleConvertDraftToPost = (draft) => {
    dispatch(addPostAsync({
      title: draft.title,
      content: draft.content,
      platformId: draft.platformId || 'plat-1',
      status: 'published',
      tags: draft.tags || ['draft']
    }));
    dispatch(deleteDraft(draft.id));
  };

  return (
    <div className="card">
      <div className="card-title">
        <FileText size={18} color="var(--accent-amber)" />
        <span>Content Drafts ({drafts.length})</span>
      </div>

      {drafts.length === 0 ? (
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', padding: '1rem' }}>
          No active drafts.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {drafts.map((draft) => (
            <div
              key={draft.id}
              style={{
                background: 'var(--bg-main)',
                padding: '0.75rem',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem'
              }}
            >
              <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{draft.title}</div>
              <p style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {draft.content}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.2rem' }}>
                <span className="badge badge-amber" style={{ fontSize: '0.65rem' }}>Draft</span>
                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <button
                    onClick={() => handleConvertDraftToPost(draft)}
                    className="btn btn-sm btn-primary"
                    style={{ padding: '0.15rem 0.4rem', fontSize: '0.7rem' }}
                    title="Publish draft as post"
                  >
                    <Send size={12} />
                    <span>Publish</span>
                  </button>
                  <button
                    onClick={() => dispatch(deleteDraft(draft.id))}
                    className="btn btn-sm btn-danger"
                    style={{ padding: '0.15rem 0.4rem', fontSize: '0.7rem' }}
                    title="Delete draft"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
