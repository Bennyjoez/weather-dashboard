import { createSlice } from "@reduxjs/toolkit";
import { createSelector } from "@reduxjs/toolkit";

/*
  cachedCoords: the lat/lon that produced the current weather data.
  Used by the delta-check in useWeatherData to decide whether to
  re-fetch when the resolved location changes slightly (e.g., GPS
  drift) vs. meaningfully (e.g., user moved cities).
*/
const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    current: null,
    hourly: null,
    daily: null,
    units: "metric",
    lastFetchedAt: null,
    cachedCoords: null,
    loading: false,
    error: null,
  },
  reducers: {
    fetchStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchSuccess: (state, action) => {
      const { current, hourly, daily, coords } = action.payload;
      state.current = current;
      state.hourly = hourly;
      state.daily = daily;
      state.lastFetchedAt = Date.now();
      state.cachedCoords = coords;
      state.loading = false;
      state.error = null;
    },
    fetchError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setUnits: (state, action) => {
      state.units = action.payload;
    },
    clearWeather: (state) => {
      state.current = null;
      state.hourly = null;
      state.daily = null;
      state.lastFetchedAt = null;
      state.cachedCoords = null;
      state.error = null;
    },
  },
});

export const { fetchStart, fetchSuccess, fetchError, setUnits, clearWeather } =
  weatherSlice.actions;
export default weatherSlice.reducer;

// Selectors

const selectWeatherState = (state) => state.weather;

export const selectCurrentWeather = createSelector(
  selectWeatherState,
  (weather) => weather.current,
);

export const selectHourlyForecast = createSelector(
  selectWeatherState,
  (weather) => weather.hourly,
);

export const selectDailyForecast = createSelector(
  selectWeatherState,
  (weather) => weather.daily,
);

export const selectWeatherUnits = createSelector(
  selectWeatherState,
  (weather) => weather.units,
);
export const selectWeatherLoading = createSelector(
  selectWeatherState,
  (weather) => weather.loading,
);
export const selectWeatherError = createSelector(
  selectWeatherState,
  (weather) => weather.error,
);
export const selectLastFetchedAt = createSelector(
  selectWeatherState,
  (weather) => weather.lastFetchedAt,
);
export const selectCachedCoords = createSelector(
  selectWeatherState,
  (weather) => weather.cachedCoords,
);

export const selectHasWeatherData = createSelector(
  selectWeatherState,
  ({ current, hourly, daily }) =>
    current !== null && hourly !== null && daily !== null,
);

// Slices today's hourly data — the API returns 48h, we display 24h
export const selectTodayHourly = createSelector(
  selectHourlyForecast,
  (hourly) => {
    if (!hourly) return null;
    const now = Date.now() / 1000;
    return hourly.filter((h) => h.dt >= now).slice(0, 24);
  },
);
