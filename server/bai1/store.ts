import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userslice";

export const store = configureStore({
  reducer: {
    user: userReducer,
  },
});

// Lấy kiểu RootState và AppDispatch để dùng trong project
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
