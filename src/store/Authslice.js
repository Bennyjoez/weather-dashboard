import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    apiKey: null,
  },
  reducers: {
    setApiKey: (state, action) => {
      state.apiKey = action.payload;
    },
    clearApiKey: (state) => {
      state.apiKey = null;
    },
  },
});

export const { setApiKey, clearApiKey } = authSlice.actions;
export default authSlice.reducer;
