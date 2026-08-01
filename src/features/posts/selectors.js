import { createSelector } from '@reduxjs/toolkit';
import {
  selectAllPosts,
  selectSearchQuery,
  selectStatusFilter,
  selectSelectedTag,
  selectSortBy
} from './postsSlice';
import { selectSelectedPlatformId, selectAllPlatforms } from '../platforms/platformsSlice';

// ----------------------------------------------------
// 1. UNMEMOIZED SELECTOR (Recomputes on EVERY call)
// ----------------------------------------------------
export const selectFilteredPostsUnmemoized = (state) => {
  const posts = selectAllPosts(state);
  const selectedPlatform = selectSelectedPlatformId(state);
  const search = selectSearchQuery(state).toLowerCase();
  const status = selectStatusFilter(state);
  const tag = selectSelectedTag(state);
  const sort = selectSortBy(state);

  // Artificial CPU load simulation to highlight memoization benefits on derived state
  let sum = 0;
  for (let i = 0; i < 5000; i++) {
    sum += Math.sqrt(i);
  }

  let result = posts.filter((post) => {
    const matchesPlatform = selectedPlatform === 'all' || post.platformId === selectedPlatform;
    const matchesSearch = !search || post.title.toLowerCase().includes(search) || post.content.toLowerCase().includes(search);
    const matchesStatus = status === 'all' || post.status === status;
    const matchesTag = tag === 'all' || (post.tags && post.tags.includes(tag));
    return matchesPlatform && matchesSearch && matchesStatus && matchesTag;
  });

  if (sort === 'likes') {
    result.sort((a, b) => b.likes - a.likes);
  } else if (sort === 'title') {
    result.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  return result;
};

// ----------------------------------------------------
// 2. MEMOIZED SELECTOR (Using Reselect / createSelector)
// ----------------------------------------------------
export const selectFilteredPostsMemoized = createSelector(
  [
    selectAllPosts,
    selectSelectedPlatformId,
    selectSearchQuery,
    selectStatusFilter,
    selectSelectedTag,
    selectSortBy
  ],
  (posts, selectedPlatform, searchQuery, statusFilter, selectedTag, sortBy) => {
    const search = searchQuery.toLowerCase();

    // Artificial CPU load simulation (only runs when input selectors produce NEW references)
    let sum = 0;
    for (let i = 0; i < 5000; i++) {
      sum += Math.sqrt(i);
    }

    let result = posts.filter((post) => {
      const matchesPlatform = selectedPlatform === 'all' || post.platformId === selectedPlatform;
      const matchesSearch = !search || post.title.toLowerCase().includes(search) || post.content.toLowerCase().includes(search);
      const matchesStatus = statusFilter === 'all' || post.status === statusFilter;
      const matchesTag = selectedTag === 'all' || (post.tags && post.tags.includes(selectedTag));
      return matchesPlatform && matchesSearch && matchesStatus && matchesTag;
    });

    if (sortBy === 'likes') {
      result.sort((a, b) => b.likes - a.likes);
    } else if (sortBy === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return result;
  }
);

// Derived Memoized Selector: Unique Tags List
export const selectUniqueTagsMemoized = createSelector(
  [selectAllPosts],
  (posts) => {
    const tagSet = new Set();
    posts.forEach(p => p.tags && p.tags.forEach(t => tagSet.add(t)));
    return Array.from(tagSet);
  }
);

// Derived Memoized Selector: Platform Stats Summary
export const selectPlatformStatsMemoized = createSelector(
  [selectAllPlatforms, selectAllPosts],
  (platforms, posts) => {
    return platforms.map((plat) => {
      const platformPosts = posts.filter((p) => p.platformId === plat.id);
      const totalLikes = platformPosts.reduce((acc, p) => acc + (p.likes || 0), 0);
      const totalShares = platformPosts.reduce((acc, p) => acc + (p.shares || 0), 0);
      return {
        ...plat,
        postCount: platformPosts.length,
        totalLikes,
        totalShares
      };
    });
  }
);
