import { type UserDto, type UserRegistrationDto } from "@/models/user.models";
import baseApi from "./base.api";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation<UserDto, UserRegistrationDto>({
      query: ({ username, email, password}) => ({
        method: "POST",
        url: `/users/register`,
        body: {
          username,
          email,
          password
        },
        skipAuth: true
      })
    }),
    getUser: builder.query<UserDto, { userId: string }>({
      query: ({ userId }) => ({
        method: "GET",
        url: `/users/${userId}`,
      })
    })
  })
});

export const { useRegisterMutation } = userApi;
