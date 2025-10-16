import { createSlice } from "@reduxjs/toolkit";
import { userApi } from "../api/user.api";

type UserState = {
  isLoaded: boolean;
  id?: string;
  username?: string;
  email?: string;
  libraryId?: string;
}

const getInitialState = (): UserState => ({
  isLoaded: false,
  id: undefined,
  username: undefined,
  email: undefined,
  libraryId: undefined,
});

export const userSlice = createSlice({
  name: "user",
  initialState: getInitialState(),
  reducers: {
    setUser: (state, { payload }: { payload: Partial<UserState> }) => {
      state.isLoaded = true;
      state.id = payload.id ?? state.id;
      state.username = payload.username ?? state.username;
      state.email = payload.email ?? state.email;
      state.libraryId = payload.libraryId ?? state.libraryId;
    },
    clearUser: (state) => {
      state.isLoaded = false;
      state.id = undefined;
      state.username = undefined;
      state.email = undefined;
      state.libraryId = undefined;
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(userApi.endpoints.getUser.matchFulfilled, (state, { payload }) => {
        state.isLoaded = true;
        state.id = payload.id;
        state.username = payload.username;
        state.email = payload.email;
        state.libraryId = payload.libraryId;
      })
  }
});

export const {
  setUser,
  clearUser
} = userSlice.actions;