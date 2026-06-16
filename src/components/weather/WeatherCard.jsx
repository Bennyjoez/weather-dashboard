import WeatherIcon, { getWeatherMeta } from "./WeatherIcon";

export default function WeatherCard({ day, units }) {
  const tempUnit = units === "metric" ? "°C" : "°F";

  /*
    Normalise day shape - the /v1/daily response can vary between
    flat properties and nested objects depending on API version.
  */
  const date = day.dt ? new Date(day.dt * 1000) : new Date(day.date);
  const dayLabel = date.toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const isToday = new Date().toDateString() === date.toDateString();

  const code = day.weather_code ?? day.weathercode ?? day.weather?.[0]?.id ?? 0;
  const high =
    day.temperature_2m_max ??
    day.temp?.max ??
    day.tempMax ??
    day.maxTemp ??
    "--";
  const low =
    day.temperature_2m_min ??
    day.temp?.min ??
    day.tempMin ??
    day.minTemp ??
    "--";
  const pop = day.precipitation_probability_max ?? day.pop ?? null;
  const wind =
    day.wind_speed_10m_max ?? day.wind_speed ?? day.windSpeed ?? null;
  const windUnit = units === "metric" ? "km/h" : "mph";

  const { label } = getWeatherMeta(code);

  return (
    <div
      className={`
      glass-card p-4 space-y-3 transition-all duration-200
      hover:bg-white/10 hover:scale-[1.02] hover:shadow-lg hover:shadow-sky-900/20
      ${isToday ? "border-sky-500/30 bg-sky-500/5" : ""}
    `}
    >
      <div className="flex items-center justify-between">
        <div>
          <p
            className={`text-sm font-semibold ${isToday ? "text-sky-400" : "text-slate-300"}`}
          >
            {isToday
              ? "Today"
              : date.toLocaleDateString([], { weekday: "short" })}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            {date.toLocaleDateString([], { month: "short", day: "numeric" })}
          </p>
        </div>
        <WeatherIcon code={code} size="md" />
      </div>

      <p className="text-xs text-slate-400 leading-snug">{label}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-1.5">
          <span className="text-lg font-semibold text-slate-100">
            {typeof high === "number" ? `${Math.round(high)}${tempUnit}` : high}
          </span>
          <span className="text-sm text-slate-500">
            / {typeof low === "number" ? `${Math.round(low)}${tempUnit}` : low}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-1 border-t border-white/5">
        {pop !== null && (
          <span className="text-xs text-sky-400 font-medium">
            💧 {Math.round(pop * (pop <= 1 ? 100 : 1))}%
          </span>
        )}
        {wind !== null && (
          <span className="text-xs text-slate-500">
            💨 {Math.round(wind)} {windUnit}
          </span>
        )}
      </div>
    </div>
  );
}
