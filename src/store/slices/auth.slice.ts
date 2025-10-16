import { DateTime } from "luxon";
import { createSlice } from "@reduxjs/toolkit";
import authApi from "../api/auth.api";
import { getAuthFromLocalStorage, resetAuthLocalStorage, setAuthToLocalStorage } from "@/utils/common.utils";

type AuthState = {
  isAuthenticated: boolean;
  userId?: string;
  token?: string;
  expiresAt?: number;
}

const initialState = (): AuthState => {
    const { token, userId } = getAuthFromLocalStorage();
    if (token && userId) {
        return {
            isAuthenticated: true,
            token,
            userId,
            expiresAt: undefined,
        }
    }
    resetAuthLocalStorage();
    return {
        isAuthenticated: false,
        token: undefined,
        userId: undefined,
        expiresAt: undefined,
    }
}

export const authSlice = createSlice({
  name: "auth",
  initialState: initialState(),
  reducers: {
    // logout action to clear auth state
    logout: (state) => {
      state.isAuthenticated = false;
      state.userId = undefined;
      state.token = undefined;
      state.expiresAt = undefined;
      resetAuthLocalStorage();
    },
  },
  extraReducers: (builder) => builder
    .addMatcher(authApi.endpoints.login.matchFulfilled, (state, { payload }) => {
      state.isAuthenticated = true;
      state.userId = payload.userId;
      state.token = payload.token;
      state.expiresAt = DateTime.now().plus({ seconds: payload.expiresIn }).toMillis();
      setAuthToLocalStorage(payload.token, payload.userId);
    })
});

export const {
  logout,
} = authSlice.actions;