import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { isCacheValid } from "../utils/Cache";
import { fetchIpLookup, fetchWeather, fetchWeatherGeo } from "../services/Weatherapi";
import { coordsDeltaExceeds } from "../utils/Geo";
import { useGeolocation } from "./Usegeolocation";
import { selectCoords, selectPermissions, setCoords, setLocationMeta } from "../store/Locationslice";
import { fetchError, fetchStart, fetchSuccess, selectCachedCoords, selectLastFetchedAt, selectWeatherUnits } from "../store/Weatherslice";

export function useWeatherData({ onToast }) {
  const dispatch = useDispatch();
  const { requestBrowserLocation } = useGeolocation();

  const currentCoords = useSelector(selectCoords);
  const cachedCoords = useSelector(selectCachedCoords);
  const lastFetchedAt = useSelector(selectLastFetchedAt);
  const units = useSelector(selectWeatherUnits);
  const permissions = useSelector(selectPermissions);

  /*
    Resolves coordinates in priority order:
      1. Browser geolocation (most accurate, requires permission)
      2. /v1/weather-geo  (IP-based, returns weather + geo headers in one call)
      3. /v1/ip-lookup    (fallback if weather-geo is unavailable)

    When weather-geo succeeds it also sets location metadata and weather
    data simultaneously, saving one extra API call.
  */
  const resolveLocationAndFetch = useCallback(async () => {
    dispatch(fetchStart());
    try {
      // --- Step 1: Try browser geolocation ---
      let resolvedCoords = null;
      try {
        resolvedCoords = await requestBrowserLocation();
      } catch (geoErr) {
        if (geoErr.code !== "UNSUPPORTED") {
          onToast({ type: "info", message: geoErr.message });
        }
      }

      // --- Step 2: IP fallback if browser geo failed ---
      if (!resolvedCoords) {
        try {
          const geoResult = await fetchWeatherGeo();
          const { geo, data } = geoResult;

          if (geo.lat && geo.lon) {
            resolvedCoords = { lat: geo.lat, lon: geo.lon };
            dispatch(setCoords({ lat: geo.lat, lon: geo.lon, source: "ip" }));
            dispatch(
              setLocationMeta({
                cityName: geo.cityName,
                region: geo.region,
                country: geo.country,
              }),
            );

            /*
              weather-geo returned bundled weather data - dispatch it directly
              and skip the separate /v1/weather call to save a request.
            */
            if (data) {
              dispatch(
                fetchSuccess({
                  current: data.current ?? data,
                  hourly: data.hourly ?? null,
                  daily: data.daily ?? null,
                  coords: resolvedCoords,
                }),
              );
              onToast({
                type: "success",
                message: `Weather loaded for ${geo.cityName || "your location"}.`,
              });
              return;
            }
          }
        } catch {
          // weather-geo failed - try ip-lookup as last resort
          try {
            const ipData = await fetchIpLookup();
            if (ipData.lat && ipData.lon) {
              resolvedCoords = { lat: ipData.lat, lon: ipData.lon };
              dispatch(
                setCoords({ lat: ipData.lat, lon: ipData.lon, source: "ip" }),
              );
              dispatch(
                setLocationMeta({
                  cityName: ipData.city ?? ipData.cityName ?? null,
                  region: ipData.region ?? null,
                  country: ipData.country ?? null,
                }),
              );
            }
          } catch (ipErr) {
            throw { message: "Could not determine your location." };
          }
        }
      }

      if (!resolvedCoords) {
        throw {
          message:
            "Location resolution failed. Please enter your API key and try again.",
        };
      }

      // --- Step 3: Fetch weather for resolved coordinates ---
      await fetchAndDispatchWeather(resolvedCoords, units);
    } catch (err) {
      const message = err?.message || "Failed to load weather data.";
      dispatch(fetchError(message));
      onToast({ type: "error", message });
    }
  }, [dispatch, requestBrowserLocation, units, onToast]);

  /*
    Smart cache check:
      - Skip fetch if cache is still valid (< 10 min old) AND coords
        haven't moved beyond the 0.05° threshold.
      - forceRefresh bypasses both checks (manual refresh button).
  */
  const loadWeather = useCallback(
    async ({ forceRefresh = false } = {}) => {
      const coordsUnchanged = !coordsDeltaExceeds(cachedCoords, currentCoords);
      const cacheStillFresh = isCacheValid(lastFetchedAt);

      if (
        !forceRefresh &&
        cacheStillFresh &&
        coordsUnchanged &&
        currentCoords.lat
      ) {
        onToast({
          type: "info",
          message: "Showing cached data - still fresh.",
        });
        return;
      }

      if (currentCoords.lat && currentCoords.lon) {
        // Coords already known - go straight to weather fetch
        dispatch(fetchStart());
        try {
          await fetchAndDispatchWeather(currentCoords, units);
        } catch (err) {
          const message = err?.message || "Failed to refresh weather.";
          dispatch(fetchError(message));
          onToast({ type: "error", message });
        }
      } else {
        await resolveLocationAndFetch();
      }
    },
    [
      cachedCoords,
      currentCoords,
      lastFetchedAt,
      units,
      dispatch,
      resolveLocationAndFetch,
      onToast,
    ],
  );

  async function fetchAndDispatchWeather(coords, units) {
    const data = await fetchWeather({
      lat: coords.lat,
      lon: coords.lon,
      units,
    });
    dispatch(
      fetchSuccess({
        current: data.current ?? data,
        hourly: data.hourly ?? null,
        daily: data.daily ?? null,
        coords,
      }),
    );
    onToast({ type: "success", message: "Weather updated." });
  }

  return { loadWeather, resolveLocationAndFetch };
}
