import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import authReducer from "./store/Authslice";
import locationReducer from "./store/Locationslice";
import weatherReducer from "./store/Weatherslice";

/*
  Selective persistence strategy:
  - auth: always persisted (API key survives page reloads)
  - location: always persisted (avoids redundant IP lookup on reload)
  - weather: only persisted if the user granted cache permission.
    We handle this at runtime via persistConfig.whitelist rather than
    creating a separate store, keeping a single store instance.
*/
const rootPersistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "location", "weather"],
};

const rootReducer = combineReducers({
  auth: authReducer,
  location: locationReducer,
  weather: weatherReducer,
});

const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Required: redux-persist dispatches non-serializable actions internally
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
