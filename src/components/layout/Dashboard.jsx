import { useSelector } from "react-redux";
import CurrentWeather from "../weather/CurrentWeather";
import HourlyForecast from "../weather/HourlyForecast";
import DailyForecast from "../weather/DailyForecast";
import LoadingSpinner from "../Loadingspinner";
import { selectHasWeatherData, selectWeatherError, selectWeatherLoading } from "../../store/Weatherslice";

function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4 text-center px-4">
      <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
        <svg
          className="w-7 h-7 text-red-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
          />
        </svg>
      </div>
      <div>
        <p className="text-slate-300 font-medium">{message}</p>
        <p className="text-slate-500 text-sm mt-1">
          Check your API key and connection, then try again.
        </p>
      </div>
      <button onClick={onRetry} className="btn-primary mt-1">
        Retry
      </button>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3 text-center px-4">
      <span className="text-6xl" aria-hidden>
        🌤️
      </span>
      <p className="text-slate-400 font-medium">Fetching your weather...</p>
      <p className="text-slate-600 text-sm">This only takes a moment.</p>
    </div>
  );
}

export default function Dashboard({ onRetry }) {
  const loading = useSelector(selectWeatherLoading);
  const error = useSelector(selectWeatherError);
  const hasData = useSelector(selectHasWeatherData);

  if (loading && !hasData) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <LoadingSpinner size="lg" label="Loading weather data..." />
      </div>
    );
  }

  if (error && !hasData) {
    console.log("Dashboard error:", error);
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  if (!hasData) {
    return <EmptyState />;
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 animate-fade-in">
      {/* Stale-data refresh indicator - shown while revalidating cached data */}
      {loading && hasData && (
        <div className="flex items-center gap-2 text-xs text-sky-400 font-medium animate-pulse">
          <svg
            className="w-3.5 h-3.5 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
            />
          </svg>
          Refreshing...
        </div>
      )}

      {/* Current conditions - full width */}
      <CurrentWeather />

      {/* Hourly strip - full width */}
      <HourlyForecast />

      {/* 7-day grid */}
      <DailyForecast />
    </main>
  );
}
