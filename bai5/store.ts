// src/redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import companyReducer from "./companySlice";

export const store = configureStore({
  reducer: {
    company: companyReducer,
  },
});

// kiểu dữ liệu cho hooks
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
