import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';

// Redux Toolkit Entity Adapter for Platforms Normalized State
const platformsAdapter = createEntityAdapter({
  selectId: (platform) => platform.id,
  sortComparer: (a, b) => a.name.localeCompare(b.name)
});

const initialPlatforms = [
  { id: 'plat-1', name: 'Twitter / X', code: 'twitter', icon: 'MessageSquare', color: '#38bdf8', active: true, postCount: 3 },
  { id: 'plat-2', name: 'LinkedIn', code: 'linkedin', icon: 'Share2', color: '#0a66c2', active: true, postCount: 2 },
  { id: 'plat-3', name: 'Instagram', code: 'instagram', icon: 'Image', color: '#e1306c', active: true, postCount: 2 },
  { id: 'plat-4', name: 'Dev.to', code: 'devto', icon: 'Code', color: '#10b981', active: false, postCount: 1 }
];

const initialState = platformsAdapter.getInitialState({
  status: 'succeeded',
  selectedPlatformId: 'all'
}, initialPlatforms);

const platformsSlice = createSlice({
  name: 'platforms',
  initialState,
  reducers: {
    setSelectedPlatform(state, action) {
      state.selectedPlatformId = action.payload;
    },
    togglePlatformActive(state, action) {
      const platformId = action.payload;
      const platform = state.entities[platformId];
      if (platform) {
        platform.active = !platform.active;
      }
    }
  }
});

export const { setSelectedPlatform, togglePlatformActive } = platformsSlice.actions;

// Export normalized entity selectors
export const {
  selectAll: selectAllPlatforms,
  selectById: selectPlatformById,
  selectIds: selectPlatformIds
} = platformsAdapter.getSelectors((state) => state.platforms);

export const selectSelectedPlatformId = (state) => state.platforms.selectedPlatformId;

export default platformsSlice.reducer;
