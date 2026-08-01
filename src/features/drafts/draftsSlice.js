import { createSlice, createEntityAdapter, createIdGenerator } from '@reduxjs/toolkit';

const draftsAdapter = createEntityAdapter({
  selectId: (draft) => draft.id,
  sortComparer: (a, b) => b.updatedAt.localeCompare(a.updatedAt)
});

const initialDrafts = [
  {
    id: 'draft-101',
    title: 'Redux Toolkit Best Practices Guide',
    content: 'Always normalize complex nested state structures using createEntityAdapter to avoid deep nested copies.',
    platformId: 'plat-2', // LinkedIn
    tags: ['react', 'redux'],
    updatedAt: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'draft-102',
    title: 'Reselect Memoization Benchmark Results',
    content: 'Memoized selectors cut down redundant post filtering computations by 98% under high state churn!',
    platformId: 'plat-1', // Twitter
    tags: ['performance', 'javascript'],
    updatedAt: new Date(Date.now() - 3600000 * 5).toISOString()
  }
];

const draftsSlice = createSlice({
  name: 'drafts',
  initialState: draftsAdapter.getInitialState({
    status: 'idle'
  }, initialDrafts),
  reducers: {
    saveDraft: draftsAdapter.addOne,
    updateDraft: draftsAdapter.updateOne,
    deleteDraft: draftsAdapter.removeOne,
    clearDrafts: draftsAdapter.removeAll
  }
});

export const { saveDraft, updateDraft, deleteDraft, clearDrafts } = draftsSlice.actions;

export const {
  selectAll: selectAllDrafts,
  selectById: selectDraftById,
  selectTotal: selectTotalDrafts
} = draftsAdapter.getSelectors((state) => state.drafts);

export default draftsSlice.reducer;
