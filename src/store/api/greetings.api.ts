import { type MyEntityDto, type HelloWorldResponse } from "../../models/example.models";
import baseApi from "./base.api";


export const greetingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    registerEntity: builder.mutation<MyEntityDto, MyEntityDto>({
      query: (movie) => ({
        method: "POST",
        url: `/hello-world/entity`,
        body: movie,
      }),
    }),
    getHello: builder.query<HelloWorldResponse, void>({
      query: () => ({
        url: `/hello-world`,
      }),
    }),
  }),
  overrideExisting: false,
});

export const { 
    useRegisterEntityMutation,
    useLazyGetHelloQuery,
    useGetHelloQuery 
} = greetingsApi;