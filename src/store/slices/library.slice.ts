import type { LibraryMovieDto } from "@/models/library.models";
import { createSlice, isAnyOf } from "@reduxjs/toolkit";
import { libraryApi } from "../api/library.api";

type LibraryState = {
  movies: LibraryMovieDto[];
  unWatchedCount: number;
  watchedCount: number;
  totalCount: number;
};

const getInitialState = (): LibraryState => ({
  movies: [],
  unWatchedCount: 0,
  watchedCount: 0,
  totalCount: 0,
});

export const librarySlice = createSlice({
  name: "library",
  initialState: getInitialState(),
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(
        isAnyOf(
          libraryApi.endpoints.rateMovie.matchFulfilled,
          libraryApi.endpoints.updateWatchedStatus.matchFulfilled
        ),
        (state, { payload }) => {
          // Update the movie in the state
          const index = state.movies.findIndex(m => m.movie.id === payload.movie.id);
          if (index !== -1) {
            state.movies[index] = payload;
          }
        }
      )
      .addMatcher(libraryApi.endpoints.getLibraryMovies.matchFulfilled, (state, { payload }) => {
        state.movies = payload.movies;
        state.totalCount = payload.movies.length;
        state.watchedCount = payload.movies.filter(m => m.watched).length;
        state.unWatchedCount = state.totalCount - state.watchedCount;
      })
  }
});

