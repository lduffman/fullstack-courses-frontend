import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";

import baseApi from "./api/base.api";
import exampleSlice from "./slices/example.slice";

const reduxStore = configureStore({
  reducer: {
    // apis
    [baseApi.reducerPath]: baseApi.reducer,
    // slices
    [exampleSlice.reducerPath]: exampleSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      // .concat(exceptionListener)
      .concat(baseApi.middleware),
  devTools: true,
});

export type RootState = ReturnType<typeof reduxStore.getState>;
export type AppDispatch = typeof reduxStore.dispatch;

setupListeners(reduxStore.dispatch);

export default reduxStore;