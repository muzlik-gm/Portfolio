# Bolt's Journal - Performance Optimizations

This journal tracks critical learnings related to performance optimizations in this codebase.

## 2025-05-14 - [Initial Entry]
**Learning:** Performance-obsessed Bolt is on the case.
**Action:** Starting the hunt for bottlenecks.

## 2025-05-14 - [Parallelizing API Data Fetching]
**Learning:** Independent `getCachedData` calls were executed sequentially in the admin dashboard API, causing unnecessary latency on cache misses.
**Action:** Use `Promise.all` to parallelize multiple cache/database lookups in API routes. Also, avoid redundant `cache.getStats()` calls as `getCachedData` handles Redis availability internally.
