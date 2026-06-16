import { useSelector } from "react-redux";
import WeatherIcon, { getWeatherMeta } from "./WeatherIcon";

function StatPill({ label, value }) {
  return (
    <div className="flex flex-col items-center gap-1 px-4 py-3 rounded-xl bg-white/5 border border-white/5 min-w-[80px]">
      <span className="text-xs text-slate-500 font-medium uppercase tracking-wide">
        {label}
      </span>
      <span className="text-sm font-semibold text-slate-200">{value}</span>
    </div>
  );
}

export default function CurrentWeather() {
  const current = useSelector(selectCurrentWeather);
  const units = useSelector(selectWeatherUnits);

  if (!current) return null;

  const tempUnit = units === "metric" ? "°C" : "°F";
  const windUnit = units === "metric" ? "km/h" : "mph";

  /*
    The API may return current conditions under different key shapes
    depending on whether /v1/weather or /v1/weather-geo was used.
    Normalise both here.
  */
  const temp =
    current.temperature_2m ?? current.temp ?? current.temperature ?? "--";
  const feelsLike =
    current.apparent_temperature ??
    current.feels_like ??
    current.feelsLike ??
    "--";
  const humidity = current.relative_humidity_2m ?? current.humidity ?? "--";
  const windSpeed =
    current.wind_speed_10m ?? current.wind_speed ?? current.windSpeed ?? "--";
  const windDir = current.wind_direction_10m ?? current.wind_dir ?? "--";
  const uvIndex = current.uv_index ?? current.uvIndex ?? "--";
  const precipitation = current.precipitation ?? current.rain ?? 0;
  const weatherCode =
    current.weather_code ?? current.weathercode ?? current.condition?.code ?? 0;
  const { label } = getWeatherMeta(weatherCode);

  return (
    <div className="glass-card p-6 space-y-6 animate-slide-up">
      {/* Main temp + icon row */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="flex items-end gap-2">
            <span className="text-7xl font-light text-white tracking-tighter leading-none">
              {typeof temp === "number" ? Math.round(temp) : temp}
            </span>
            <span className="text-3xl text-slate-400 mb-2">{tempUnit}</span>
          </div>
          <p className="text-slate-400 mt-2 text-base">{label}</p>
          <p className="text-slate-500 text-sm mt-0.5">
            Feels like{" "}
            {typeof feelsLike === "number" ? Math.round(feelsLike) : feelsLike}
            {tempUnit}
          </p>
        </div>
        <WeatherIcon code={weatherCode} size="xl" className="drop-shadow-lg" />
      </div>

      {/* Stat pills */}
      <div className="flex flex-wrap gap-2">
        <StatPill
          label="Humidity"
          value={humidity !== "--" ? `${humidity}%` : "--"}
        />
        <StatPill
          label="Wind"
          value={
            windSpeed !== "--" ? `${Math.round(windSpeed)} ${windUnit}` : "--"
          }
        />
        <StatPill
          label="Wind Dir"
          value={windDir !== "--" ? `${windDir}°` : "--"}
        />
        <StatPill label="UV Index" value={uvIndex} />
        <StatPill label="Rain" value={`${precipitation} mm`} />
      </div>
    </div>
  );
}
