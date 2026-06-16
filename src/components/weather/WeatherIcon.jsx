/*
  Maps WMO Weather Interpretation Codes (WW) used by the API
  to a descriptive label and an inline SVG icon.
  Codes: https://open-meteo.com/en/docs#weathervariables
*/
const CODE_MAP = {
  0: { label: "Clear Sky", icon: "☀️" },
  1: { label: "Mainly Clear", icon: "🌤️" },
  2: { label: "Partly Cloudy", icon: "⛅" },
  3: { label: "Overcast", icon: "☁️" },
  45: { label: "Foggy", icon: "🌫️" },
  48: { label: "Icy Fog", icon: "🌫️" },
  51: { label: "Light Drizzle", icon: "🌦️" },
  53: { label: "Drizzle", icon: "🌦️" },
  55: { label: "Heavy Drizzle", icon: "🌧️" },
  61: { label: "Light Rain", icon: "🌧️" },
  63: { label: "Rain", icon: "🌧️" },
  65: { label: "Heavy Rain", icon: "🌧️" },
  71: { label: "Light Snow", icon: "🌨️" },
  73: { label: "Snow", icon: "❄️" },
  75: { label: "Heavy Snow", icon: "❄️" },
  77: { label: "Snow Grains", icon: "🌨️" },
  80: { label: "Light Showers", icon: "🌦️" },
  81: { label: "Showers", icon: "🌧️" },
  82: { label: "Heavy Showers", icon: "⛈️" },
  85: { label: "Snow Showers", icon: "🌨️" },
  86: { label: "Heavy Snow Shower", icon: "❄️" },
  95: { label: "Thunderstorm", icon: "⛈️" },
  96: { label: "Thunderstorm + Hail", icon: "⛈️" },
  99: { label: "Severe Thunderstorm", icon: "🌩️" },
};

export function getWeatherMeta(code) {
  return CODE_MAP[code] ?? { label: "Unknown", icon: "🌡️" };
}

export default function WeatherIcon({ code, size = "md", className = "" }) {
  const { icon } = getWeatherMeta(code);
  const sizes = {
    sm: "text-2xl",
    md: "text-4xl",
    lg: "text-6xl",
    xl: "text-8xl",
  };
  return (
    <span
      className={`${sizes[size] ?? sizes.md} leading-none select-none ${className}`}
      role="img"
      aria-label={getWeatherMeta(code).label}
    >
      {icon}
    </span>
  );
}
