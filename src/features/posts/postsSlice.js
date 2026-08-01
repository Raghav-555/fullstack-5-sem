import { createSlice, createEntityAdapter, createAsyncThunk } from '@reduxjs/toolkit';

// Normalized Posts Entity Adapter
export const postsAdapter = createEntityAdapter({
  selectId: (post) => post.id,
  sortComparer: (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
});

// Mock Initial Data
const mockPosts = [
  {
    id: 'post-1',
    title: 'Mastering Centralized State with Redux Toolkit',
    content: 'Redux Toolkit provides configureStore, createSlice, and createAsyncThunk to streamline global state management.',
    platformId: 'plat-1',
    status: 'published',
    likes: 142,
    shares: 28,
    tags: ['react', 'redux'],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 'post-2',
    title: 'Why State Normalization Matters in Large React Apps',
    content: 'Storing entities by ID (byId & allIds) removes duplication and enables O(1) state updates across feeds.',
    platformId: 'plat-2',
    status: 'published',
    likes: 289,
    shares: 64,
    tags: ['architecture', 'javascript'],
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString()
  },
  {
    id: 'post-3',
    title: 'Selector Optimization with Reselect and createSelector',
    content: 'Memoized selectors cache computed derived state to prevent expensive re-calculations on unrelated updates.',
    platformId: 'plat-1',
    status: 'scheduled',
    likes: 45,
    shares: 8,
    tags: ['performance', 'redux'],
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
  },
  {
    id: 'post-4',
    title: 'Building Responsive Dashboards with CSS Grid & Flexbox',
    content: 'Modern CSS combined with clean React component trees creates ultra-responsive web interfaces.',
    platformId: 'plat-3',
    status: 'published',
    likes: 512,
    shares: 104,
    tags: ['css', 'frontend'],
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    id: 'post-5',
    title: 'Asynchronous Workflows with createAsyncThunk',
    content: 'Handle pending, fulfilled, and rejected promise lifecycles seamlessly without manual dispatch boilerplates.',
    platformId: 'plat-4',
    status: 'scheduled',
    likes: 76,
    shares: 12,
    tags: ['async', 'redux'],
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString()
  }
];

// Async Thunks simulating Mock API requests
export const fetchPosts = createAsyncThunk('posts/fetchPosts', async (_, { rejectWithValue }) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate 800ms API delay
    return mockPosts;
  } catch (err) {
    return rejectWithValue('Failed to fetch posts from mock server');
  }
});

export const addPostAsync = createAsyncThunk('posts/addPostAsync', async (newPostData, { rejectWithValue }) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newPost = {
      id: `post-${Date.now()}`,
      likes: 0,
      shares: 0,
      createdAt: new Date().toISOString(),
      ...newPostData
    };
    return newPost;
  } catch (err) {
    return rejectWithValue('Failed to create post');
  }
});

export const updatePostAsync = createAsyncThunk('posts/updatePostAsync', async ({ id, changes }, { rejectWithValue }) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { id, changes };
  } catch (err) {
    return rejectWithValue('Failed to update post');
  }
});

export const deletePostAsync = createAsyncThunk('posts/deletePostAsync', async (postId, { rejectWithValue }) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return postId;
  } catch (err) {
    return rejectWithValue('Failed to delete post');
  }
});

const initialState = postsAdapter.getInitialState({
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  searchQuery: '',
  statusFilter: 'all', // 'all' | 'published' | 'scheduled'
  selectedTag: 'all',
  sortBy: 'newest' // 'newest' | 'likes' | 'title'
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: postsAdapter.setAll(initialState, mockPosts),
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setStatusFilter(state, action) {
      state.statusFilter = action.payload;
    },
    setSelectedTag(state, action) {
      state.selectedTag = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    // Direct synchronous reducers for testing
    postLiked(state, action) {
      const postId = action.payload;
      const existingPost = state.entities[postId];
      if (existingPost) {
        existingPost.likes += 1;
      }
    },
    postShared(state, action) {
      const postId = action.payload;
      const existingPost = state.entities[postId];
      if (existingPost) {
        existingPost.shares += 1;
      }
    },
    // Action to mutate an unrelated slice parameter to demonstrate memoization
    triggerUnrelatedUpdate(state) {
      state.error = state.error ? null : 'Simulated unrelated notification';
    }
  },
  extraReducers: (builder) => {
    builder
      // fetchPosts
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        postsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      // addPostAsync
      .addCase(addPostAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(addPostAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        postsAdapter.addOne(state, action.payload);
      })
      // updatePostAsync
      .addCase(updatePostAsync.fulfilled, (state, action) => {
        postsAdapter.updateOne(state, action.payload);
      })
      // deletePostAsync
      .addCase(deletePostAsync.fulfilled, (state, action) => {
        postsAdapter.removeOne(state, action.payload);
      });
  }
});

export const {
  setSearchQuery,
  setStatusFilter,
  setSelectedTag,
  setSortBy,
  postLiked,
  postShared,
  triggerUnrelatedUpdate
} = postsSlice.actions;

// Base Entity Selectors
export const {
  selectAll: selectAllPosts,
  selectById: selectPostById,
  selectIds: selectPostIds,
  selectTotal: selectTotalPosts
} = postsAdapter.getSelectors((state) => state.posts);

export const selectPostsStatus = (state) => state.posts.status;
export const selectPostsError = (state) => state.posts.error;
export const selectSearchQuery = (state) => state.posts.searchQuery;
export const selectStatusFilter = (state) => state.posts.statusFilter;
export const selectSelectedTag = (state) => state.posts.selectedTag;
export const selectSortBy = (state) => state.posts.sortBy;

export default postsSlice.reducer;
