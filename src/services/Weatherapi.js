import axiosInstance from "./axiosInstance";

/*
  All functions append ai=false via the Axios instance default params.
  Callers only need to pass the domain-specific parameters.

  IP-based lookup — no lat/lon required. The API auto-detects the
  caller's IP and returns coordinates + location metadata in the
  response body.
*/
export async function fetchIpLookup() {
  const { data } = await axiosInstance.get("/v1/ip-lookup", {
    params: { ip: "auto" },
  });
  return data;
}

/*
  Single-call endpoint that returns current + forecast bundled.
  Used as the primary data fetch to minimise request count against
  the 1,000/month free-tier limit.
*/
export async function fetchWeather({ lat, lon, days = 7, units = "metric" }) {
  const { data } = await axiosInstance.get("/v1/weather", {
    params: { lat, lon, days, units },
  });
  return data;
}

export async function fetchCurrent({ lat, lon, units = "metric" }) {
  const { data } = await axiosInstance.get("/v1/current", {
    params: { lat, lon, units },
  });
  return data;
}

export async function fetchHourly({ lat, lon, units = "metric" }) {
  const { data } = await axiosInstance.get("/v1/hourly", {
    params: { lat, lon, units },
  });
  return data;
}

export async function fetchDaily({ lat, lon, days = 7, units = "metric" }) {
  const { data } = await axiosInstance.get("/v1/daily", {
    params: { lat, lon, days, units },
  });
  return data;
}

/*
  Geo-IP weather — auto-detects location from IP.
  Returns weather data + geo metadata (city, region, country)
  in the response headers: x-city, x-region, x-country, x-lat, x-lon.
*/
export async function fetchWeatherGeo() {
  const response = await axiosInstance.get("/v1/weather-geo", {
    params: { ip: "auto" },
  });
  return {
    data: response.data,
    geo: {
      cityName: response.headers["x-city"] || null,
      region: response.headers["x-region"] || null,
      country: response.headers["x-country"] || null,
      lat: parseFloat(response.headers["x-lat"]) || null,
      lon: parseFloat(response.headers["x-lon"]) || null,
    },
  };
}
