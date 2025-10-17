import { type MovieDto } from "./movie.models";

export type LibraryMovieDto = {
    movie: MovieDto;
    watched: boolean;
    rating: number;
}

export type LibraryDto = {
    id: string;
    movies: LibraryMovieDto[];
}