import { useSelector } from "react-redux";
import WeatherIcon from "./WeatherIcon";

function HourlyCard({ hour, tempUnit }) {
  const time = new Date(hour.dt * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  const temp = hour.temp ?? hour.temperature_2m ?? hour.temperature ?? "--";
  const code =
    hour.weather_code ?? hour.weathercode ?? hour.weather?.[0]?.id ?? 0;
  const pop = hour.pop ?? hour.precipitation_probability ?? null;

  return (
    <div
      className="flex flex-col items-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/5
                    hover:bg-white/10 transition-colors duration-200 min-w-[72px] shrink-0"
    >
      <span className="text-xs text-slate-500 font-medium whitespace-nowrap">
        {time}
      </span>
      <WeatherIcon code={code} size="sm" />
      <span className="text-sm font-semibold text-slate-200">
        {typeof temp === "number" ? `${Math.round(temp)}${tempUnit}` : temp}
      </span>
      {pop !== null && (
        <span className="text-xs text-sky-400 font-medium">
          {Math.round(pop * (pop <= 1 ? 100 : 1))}%
        </span>
      )}
    </div>
  );
}

export default function HourlyForecast() {
  const hourly = useSelector(selectTodayHourly);
  const units = useSelector(selectWeatherUnits);

  if (!hourly?.length) return null;

  const tempUnit = units === "metric" ? "°C" : "°F";

  return (
    <div className="glass-card p-5 space-y-4 animate-slide-up">
      <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
        Hourly Forecast
      </h3>
      {/* Horizontal scroll - hide scrollbar on all browsers via index.css global rule */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mb-1">
        {hourly.map((hour) => (
          <HourlyCard key={hour.dt} hour={hour} tempUnit={tempUnit} />
        ))}
      </div>
    </div>
  );
}
