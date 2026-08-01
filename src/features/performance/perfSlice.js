import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isMemoizedMode: true,
  memoizedComputeCount: 0,
  unmemoizedComputeCount: 0,
  lastMemoizedDurationMs: 0,
  lastUnmemoizedDurationMs: 0,
  totalSavedComputations: 0,
  logHistory: []
};

const perfSlice = createSlice({
  name: 'performance',
  initialState,
  reducers: {
    toggleMemoizedMode(state) {
      state.isMemoizedMode = !state.isMemoizedMode;
    },
    recordSelectorCompute(state, action) {
      const { isMemoized, durationMs, itemSize } = action.payload;
      const timestamp = new Date().toLocaleTimeString();
      
      if (isMemoized) {
        state.memoizedComputeCount += 1;
        state.lastMemoizedDurationMs = durationMs;
      } else {
        state.unmemoizedComputeCount += 1;
        state.lastUnmemoizedDurationMs = durationMs;
      }
      
      state.logHistory.unshift({
        id: Date.now(),
        time: timestamp,
        type: isMemoized ? 'MEMOIZED' : 'UNMEMOIZED',
        durationMs: durationMs.toFixed(3),
        itemCount: itemSize
      });
      
      if (state.logHistory.length > 20) {
        state.logHistory.pop();
      }
    },
    clearPerfLogs(state) {
      state.logHistory = [];
      state.memoizedComputeCount = 0;
      state.unmemoizedComputeCount = 0;
    }
  }
});

export const { toggleMemoizedMode, recordSelectorCompute, clearPerfLogs } = perfSlice.actions;

export const selectIsMemoizedMode = (state) => state.performance.isMemoizedMode;
export const selectPerfState = (state) => state.performance;

export default perfSlice.reducer;
