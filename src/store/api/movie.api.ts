import type { CommentDto, MovieDto, NewComment } from "@/models/movie.models";
import baseApi from "./base.api";

export const movieApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllMovies: builder.query<MovieDto[], void>({
      query: () => ({
        url: `/movies`,
      }),
    }),
    getMovieById: builder.query<MovieDto, { id: string }>({
      query: ({ id }) => ({
        url: `/movies/${id}`,
      }),
    }),
    searchMovies: builder.query<MovieDto[], { query: string }>({
      query: ({ query }) => ({
        url: `/movies/search`,
        params: { name: query },
      }),
    }),
    publishComment: builder.mutation<CommentDto, NewComment>({
      query: ({ movieId, content }) => ({
        method: "POST",
        url: `/movies/${movieId}/comments`,
        body: { content },
      }),
    }),
    getCommentsByMovieId: builder.query<CommentDto[], { movieId: string }>({
      query: ({ movieId }) => ({
        url: `/movies/${movieId}/comments`,
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetAllMoviesQuery,
  useLazyGetAllMoviesQuery,
  useGetMovieByIdQuery,
  useLazyGetMovieByIdQuery,
  useSearchMoviesQuery,
  useLazySearchMoviesQuery,
  usePublishCommentMutation,
  useGetCommentsByMovieIdQuery,
  useLazyGetCommentsByMovieIdQuery,
} = movieApi;

