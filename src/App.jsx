import { useEffect, useState, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import Header from "./components/layout/Header";
import Dashboard from "./components/layout/Dashboard";
import { useWeatherData } from "./hooks/Useweatherdata";
import { ToastContainer, useToast } from "./components/Toast";
import ApiKeyModal from "./components/Apikeymodal";
import PermissionModal from "./components/Permissionmodal";
import { selectHasCoords, selectPermissions } from "./store/Locationslice";
import { selectWeatherUnits, setUnits } from "./store/Weatherslice";

export default function App() {
  const dispatch = useDispatch();
  const apiKey = useSelector((state) => state.auth.apiKey);
  const permissions = useSelector(selectPermissions);
  const hasCoords = useSelector(selectHasCoords);
  const units = useSelector(selectWeatherUnits);

  const { toasts, addToast, dismissToast } = useToast();
  const { loadWeather } = useWeatherData({ onToast: addToast });

  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);

  /*
    Boot sequence on first render:
      1. No API key → open key modal immediately.
      2. API key present but permissions not yet set → open permission modal.
      3. Fully configured → kick off weather load.
    The permission modal's onClose receives the grant decision and calls
    loadWeather directly so we don't need an extra useEffect dependency cycle.
  */
  useEffect(() => {
    if (!apiKey) {
      setShowApiKeyModal(true);
      return;
    }
    if (permissions.geoAllowed === null) {
      setShowPermissionModal(true);
      return;
    }
    loadWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiKey]);

  const handlePermissionClose = useCallback(
    (granted) => {
      setShowPermissionModal(false);
      if (apiKey) loadWeather();
    },
    [apiKey, loadWeather],
  );

  const handleApiKeyClose = useCallback(() => {
    setShowApiKeyModal(false);
    // After key is saved the useEffect above will re-run because apiKey changed
  }, []);

  const handleRefresh = useCallback(() => {
    loadWeather({ forceRefresh: true });
  }, [loadWeather]);

  const handleToggleUnits = useCallback(() => {
    dispatch(setUnits(units === "metric" ? "imperial" : "metric"));
    loadWeather({ forceRefresh: true });
  }, [dispatch, units, loadWeather]);

  const handleRetry = useCallback(() => {
    if (!apiKey) {
      setShowApiKeyModal(true);
    } else {
      loadWeather({ forceRefresh: true });
    }
  }, [apiKey, loadWeather]);

  return (
    <div className="min-h-screen">
      <Header
        onRefresh={handleRefresh}
        onOpenApiKey={() => setShowApiKeyModal(true)}
        onToggleUnits={handleToggleUnits}
      />

      <Dashboard onRetry={handleRetry} />

      {showApiKeyModal && (
        <ApiKeyModal onClose={handleApiKeyClose} onToast={addToast} />
      )}

      {showPermissionModal && !showApiKeyModal && (
        <PermissionModal onClose={handlePermissionClose} onToast={addToast} />
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
