import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import config from "../../config";

export type FetchBaseQueryParams = {
  skipAuth?: boolean;
};

const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: config.backendBaseUrl,
  }),
  endpoints: () => ({}),
});

export default baseApi;