import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
} from "@reduxjs/toolkit/query/react";

import config from "../../config";

export type FetchBaseQueryParams = {
  endpoint?: string;
  skipAuth?: boolean;
};

const customFetchBaseQuery = ({
  endpoint,
  skipAuth = false,
}: FetchBaseQueryParams) =>
  fetchBaseQuery({
    baseUrl: endpoint
      ? `${config.backendBaseUrl}/${endpoint}`
      : config.backendBaseUrl,
    prepareHeaders: (headers) => {
      if (!skipAuth) {
        const token = localStorage.getItem("authToken");
        if (token) {
          headers.set("Authorization", `Bearer ${token}`);
        }
      }
      return headers;
    },
  });

export const handledBaseQuery: (
  _baseQueryParams: FetchBaseQueryParams
) => BaseQueryFn<FetchArgs, unknown, unknown> =
  (baseQueryParams) => async (args, api, extraOptions) => {
    const query = await customFetchBaseQuery(baseQueryParams)(
      args,
      api,
      extraOptions
    );

    if (query.error && query.error.status === 401) {
      // Handle unauthorized access, e.g., redirect to login
      console.warn("Unauthorized! Redirecting to login...");
      // api.dispatch()
    }

    return query;
  };

const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: handledBaseQuery({}),
  endpoints: () => ({}),
});

export default baseApi;
