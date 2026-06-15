import { createSlice } from "@reduxjs/toolkit";

import { createSelector } from "@reduxjs/toolkit";

/*
  source: 'browser' | 'ip' | null
  Tracks how coordinates were resolved so the app can
  display the correct permission state and fallback messaging.

  permissions.cacheAllowed - user opted in to state persistence.
  permissions.geoAllowed   - user granted browser geolocation.
*/
const locationSlice = createSlice({
  name: "location",
  initialState: {
    lat: null,
    lon: null,
    cityName: null,
    region: null,
    country: null,
    source: null,
    permissions: {
      geoAllowed: null,
      cacheAllowed: null,
    },
  },
  reducers: {
    setCoords: (state, action) => {
      const { lat, lon, source } = action.payload;
      state.lat = lat;
      state.lon = lon;
      state.source = source;
    },
    setLocationMeta: (state, action) => {
      const { cityName, region, country } = action.payload;
      state.cityName = cityName;
      state.region = region;
      state.country = country;
    },
    setPermissions: (state, action) => {
      const { geoAllowed, cacheAllowed } = action.payload;
      if (geoAllowed !== undefined) state.permissions.geoAllowed = geoAllowed;
      if (cacheAllowed !== undefined)
        state.permissions.cacheAllowed = cacheAllowed;
    },
    clearLocation: (state) => {
      state.lat = null;
      state.lon = null;
      state.cityName = null;
      state.region = null;
      state.country = null;
      state.source = null;
    },
  },
});

export const { setCoords, setLocationMeta, setPermissions, clearLocation } =
  locationSlice.actions;
export default locationSlice.reducer;

// Selectors

const selectLocationState = (state) => state.location;

export const selectCoords = createSelector(selectLocationState, (location) => ({
  lat: location.lat,
  lon: location.lon,
}));

export const selectCityName = createSelector(
  selectLocationState,
  (location) => location.cityName,
);
export const selectRegion = createSelector(
  selectLocationState,
  (location) => location.region,
);
export const selectCountry = createSelector(
  selectLocationState,
  (location) => location.country,
);
export const selectLocationSource = createSelector(
  selectLocationState,
  (location) => location.source,
);
export const selectPermissions = createSelector(
  selectLocationState,
  (location) => location.permissions,
);

export const selectDisplayLocation = createSelector(
  selectLocationState,
  ({ cityName, region, country }) => {
    if (!cityName) return null;
    return [cityName, region, country].filter(Boolean).join(", ");
  },
);

export const selectHasCoords = createSelector(
  selectCoords,
  ({ lat, lon }) => lat !== null && lon !== null,
);
