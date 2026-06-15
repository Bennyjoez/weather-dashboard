const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

/*
  Returns true when cached data is still fresh enough to display
  without triggering a new API call. Manual refresh bypasses this.
*/
export function isCacheValid(lastFetchedAt) {
  if (!lastFetchedAt) return false;
  return Date.now() - lastFetchedAt < CACHE_TTL_MS;
}

export function getTimeSinceLastFetch(lastFetchedAt) {
  if (!lastFetchedAt) return null;
  const diffMs = Date.now() - lastFetchedAt;
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "Just now";
  if (diffMin === 1) return "1 min ago";
  return `${diffMin} mins ago`;
}
