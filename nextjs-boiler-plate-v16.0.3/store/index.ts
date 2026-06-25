import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "./authSlice";
import { uiReducer } from "./uiSlice";
import { hrmsReducer } from "./hrmsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer,
    hrms: hrmsReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;