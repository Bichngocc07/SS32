// src/redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import randomReducer from "./randomSlice";

export const store = configureStore({
  reducer: {
    random: randomReducer,
  },
});

// Kiểu dữ liệu hỗ trợ cho useSelector, useDispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
