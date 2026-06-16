/*
  Haversine-free approximation sufficient for cache invalidation.
  At equatorial scale, 0.05° ≈ 5.5km - enough to distinguish
  "GPS jitter" from "user is in a different suburb/city".
  Returns true when the location has changed enough to warrant a new fetch.
*/
export function coordsDeltaExceeds(prev, next, threshold = 0.05) {
  if (!prev || !next) return true;
  const latDelta = Math.abs((prev.lat ?? 0) - (next.lat ?? 0));
  const lonDelta = Math.abs((prev.lon ?? 0) - (next.lon ?? 0));
  return latDelta > threshold || lonDelta > threshold;
}
