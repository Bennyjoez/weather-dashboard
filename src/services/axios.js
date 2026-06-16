import axios from "axios";
import { store } from "../store";


const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
  params: {
    /*
      Appended to every request - skips Gemini AI summary generation
      and preserves the AI quota on the free tier.
    */
    ai: false,
    units: "metric",
    lang: "en",
  },
});

/*
  Request interceptor: reads the API key from the live Redux store on
  every request rather than at instance creation time, so changes to
  the key (e.g., user updates it in the modal) take effect immediately
  without needing to recreate the Axios instance.
*/
axiosInstance.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const apiKey = state?.auth?.apiKey;

    if (apiKey) {
      config.headers["Authorization"] = `Bearer wai_${apiKey}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const serverMessage =
      error.response?.data?.message || error.response?.data?.error;

    let message = "Something went wrong. Please try again.";

    if (!error.response) {
      message = "Network error - check your connection.";
    } else if (status === 401) {
      message = "Invalid API key. Please check your token.";
    } else if (status === 403) {
      message = "Access denied. Your key may lack permissions.";
    } else if (status === 400) {
      message = "Bad request. Please contact support if this persists.";
    } else if (status === 429) {
      message = "Rate limit reached. Try again next month.";
    } else if (status >= 500) {
      message = "The weather service is temporarily unavailable.";
    } else if (serverMessage) {
      message = serverMessage;
    }

    return Promise.reject({ status, message, raw: error });
  },
);

export default axiosInstance;
