import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearApiKey, setApiKey } from "../store/Authslice";

export default function ApiKeyModal({ onClose, onToast }) {
  const dispatch = useDispatch();
  const existingKey = useSelector((state) => state.auth.apiKey);

  const [input, setInput] = useState(existingKey ?? "");
  const [show, setShow] = useState(false);

  function handleSave() {
    const trimmed = input.trim();
    if (!trimmed) {
      onToast({ type: "error", message: "API key cannot be empty." });
      return;
    }
    // Strip the wai_ prefix if the user accidentally included it -
    // the Axios interceptor always prepends it.
    const cleaned = trimmed.startsWith("wai_") ? trimmed.slice(4) : trimmed;
    dispatch(setApiKey(cleaned));
    onToast({ type: "success", message: "API key saved. You're ready to go!" });
    onClose();
  }

  function handleClear() {
    dispatch(clearApiKey());
    setInput("");
    onToast({ type: "info", message: "API key removed." });
  }

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-white/10 backdrop-blur-sm animate-fade-in">
      <div className="glass-card-solid w-full max-w-md p-6 space-y-5 animate-slide-up">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">
              API Key Setup
            </h2>
            <p className="text-sm text-slate-400 mt-0.5">
              Your key is stored locally and never sent to our servers.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-300 transition-colors mt-0.5"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-400 font-medium">Token</label>
          <div className="relative">
            {/* Prefix badge */}
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-mono select-none">
              wai_
            </span>
            <input
              type={show ? "text" : "password"}
              className="input-field pl-12 pr-10 font-mono text-sm"
              placeholder="your_token_here"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
              autoComplete="off"
              spellCheck={false}
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              aria-label={show ? "Hide token" : "Show token"}
            >
              {show ? (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                  />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          Don&apos;t have a key?{" "}
          <a
            href="https://weather-ai.co"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 hover:text-sky-300 underline underline-offset-2"
          >
            Get one free at weather-ai.co
          </a>
        </p>

        <div className="flex gap-3 pt-1">
          <button onClick={handleSave} className="btn-primary flex-1">
            Save Key
          </button>
          {existingKey && (
            <button onClick={handleClear} className="btn-ghost">
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
