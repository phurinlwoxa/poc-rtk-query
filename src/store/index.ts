// src/app/store.ts
import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { postsApi } from "./services/postsApi";

export const store = configureStore({
  reducer: {
    // เพิ่ม reducer ที่สร้างโดย `createApi` ลงใน store ของเรา
    [postsApi.reducerPath]: postsApi.reducer,
  },
  // เพิ่ม middleware ของ API service เพื่อเปิดใช้งาน caching, invalidation และ polling
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(postsApi.middleware),
});

// setupListeners ใช้สำหรับเปิดใช้งานพฤติกรรมบางอย่างของ RTK Query เช่น re-fetching เมื่อ focus หน้าต่าง
setupListeners(store.dispatch);

// กำหนด Type สำหรับ RootState และ AppDispatch เพื่อใช้ใน Type-safe hooks
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
