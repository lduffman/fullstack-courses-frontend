import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";

import baseApi from "./api/base.api";
import exampleSlice from "./slices/example.slice";
import { authSlice } from "./slices/auth.slice";
import { userSlice } from "./slices/user.slice";
import { librarySlice } from "./slices/library.slice";

const reduxStore = configureStore({
  reducer: {
    // apis
    [baseApi.reducerPath]: baseApi.reducer,
    // slices
    [exampleSlice.reducerPath]: exampleSlice.reducer,
    [authSlice.reducerPath]: authSlice.reducer,
    [userSlice.reducerPath]: userSlice.reducer,
    [librarySlice.reducerPath]: librarySlice.reducer,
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