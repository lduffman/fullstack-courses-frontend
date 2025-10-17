import baseApi from "./base.api";
import type { LibraryDto, LibraryMovieDto } from "@/models/library.models";


export const libraryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getLibraryMovies: build.query<LibraryDto, { libraryId: string }>({
      query: ({ libraryId }) => ({
        url: `/libraries/${libraryId}/movies`,
        method: "GET"
      }),
    }),
    addMovieToLibrary: build.mutation<void, { libraryId: string; movieId: string }>({
      query: ({ libraryId, movieId }) => ({
        url: `/libraries/${libraryId}/movies/${movieId}`,
        method: "POST",
      }),
    }),
    rateMovie: build.mutation<LibraryMovieDto, { libraryId: string; movieId: string; rating: number }>({
      query: ({ libraryId, movieId, rating }) => ({
        url: `/libraries/${libraryId}/movies/${movieId}/rating`,
        method: "PATCH",
        body: { rating }
      }),
    }),
    updateWatchedStatus: build.mutation<LibraryMovieDto, { libraryId: string; movieId: string; watched: boolean }>({
      query: ({ libraryId, movieId, watched }) => ({
        url: `/libraries/${libraryId}/movies/${movieId}/watched`,
        method: "PATCH",
        body: { watched }
      }),
    }),
  })
});

export const {
  useGetLibraryMoviesQuery,
  useAddMovieToLibraryMutation,
  useRateMovieMutation,
  useUpdateWatchedStatusMutation
} = libraryApi;