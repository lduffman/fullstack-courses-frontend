import { type AuthRequest, type AuthResponse } from "@/models/auth.models";
import baseApi from "./base.api";

const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<AuthResponse, AuthRequest>({
      query: ({ email, password }) => ({
        url: "/auth/login",
        method: "POST",
        body: { email, password },
        skipAuth: true,
      })
    })
  })
});

export const { useLoginMutation } = authApi;

export default authApi;