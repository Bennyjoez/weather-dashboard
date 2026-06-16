import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { setCoords, setPermissions } from "../store/Locationslice";

export function useGeolocation() {
  const dispatch = useDispatch();

  const requestBrowserLocation = useCallback(() => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject({
          code: "UNSUPPORTED",
          message: "Geolocation is not supported by your browser.",
        });
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude: lat, longitude: lon } = position.coords;
          dispatch(setCoords({ lat, lon, source: "browser" }));
          dispatch(setPermissions({ geoAllowed: true }));
          resolve({ lat, lon });
        },
        (err) => {
          dispatch(setPermissions({ geoAllowed: false }));
          const messages = {
            1: "Location permission denied. Using IP-based location instead.",
            2: "Location unavailable. Using IP-based location instead.",
            3: "Location request timed out. Using IP-based location instead.",
          };
          reject({
            code: err.code,
            message: messages[err.code] || "Location error.",
          });
        },
        { timeout: 8000, maximumAge: 300000 },
      );
    });
  }, [dispatch]);

  return { requestBrowserLocation };
}
