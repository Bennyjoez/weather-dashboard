import { useDispatch } from "react-redux";
import { setPermissions } from "../store/Locationslice";

export default function PermissionModal({ onClose, onToast }) {
  const dispatch = useDispatch();

  function handleGrant() {
    dispatch(setPermissions({ geoAllowed: true, cacheAllowed: true }));
    onToast({
      type: "success",
      message: "Permissions saved. Fetching your weather...",
    });
    onClose(true);
  }

  function handleDeny() {
    dispatch(setPermissions({ geoAllowed: false, cacheAllowed: false }));
    onToast({
      type: "info",
      message: "Using IP-based location. No data will be cached.",
    });
    onClose(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="glass-card-solid w-full max-w-md p-6 space-y-5 animate-slide-up">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/20 flex items-center justify-center shrink-0">
            <svg
              className="w-5 h-5 text-sky-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-100">
              Allow Permissions
            </h2>
            <p className="text-sm text-slate-400">For the best experience</p>
          </div>
        </div>

        <div className="space-y-3">
          {[
            {
              icon: (
                <svg
                  className="w-4 h-4 text-sky-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                  />
                </svg>
              ),
              title: "Device Location",
              desc: "Provides accurate, real-time weather for your exact position.",
            },
            {
              icon: (
                <svg
                  className="w-4 h-4 text-sky-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"
                  />
                </svg>
              ),
              title: "Cache App State",
              desc: "Saves weather data locally so reloads are instant and use zero API quota.",
            },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5"
            >
              <div className="mt-0.5">{icon}</div>
              <div>
                <p className="text-sm font-medium text-slate-200">{title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-500">
          Location data never leaves your device. You can change these settings
          at any time.
        </p>

        <div className="flex gap-3">
          <button onClick={handleGrant} className="btn-primary flex-1">
            Allow All
          </button>
          <button onClick={handleDeny} className="btn-ghost flex-1">
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
