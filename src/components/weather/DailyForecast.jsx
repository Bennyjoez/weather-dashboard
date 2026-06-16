import { useSelector } from "react-redux";
import WeatherCard from "./WeatherCard";

export default function DailyForecast() {
  const daily = useSelector(selectDailyForecast);
  const units = useSelector(selectWeatherUnits);

  if (!daily?.length) return null;

  /*
    The API can return daily data as either an array of day objects
    or as an object of parallel arrays (Open-Meteo style).
    Normalise both shapes into an array of day objects.
  */
  const days = Array.isArray(daily)
    ? daily
    : (() => {
        const keys = Object.keys(daily);
        const len = daily[keys[0]]?.length ?? 0;
        return Array.from({ length: len }, (_, i) =>
          Object.fromEntries(keys.map((k) => [k, daily[k][i]])),
        );
      })();

  return (
    <div className="space-y-4 animate-slide-up">
      <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider px-1">
        {days.length}-Day Forecast
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
        {days.slice(0, 7).map((day, idx) => (
          <WeatherCard
            key={day.dt ?? day.date ?? idx}
            day={day}
            units={units}
          />
        ))}
      </div>
    </div>
  );
}
