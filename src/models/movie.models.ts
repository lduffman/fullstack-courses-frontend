import type z from "zod";
import type { commentSchema, movieSchema } from "./movie.constants";

export type MovieDto = {
    id: string;
    name: string;
    year: string;
    plot: string;
    posterUrl: string;
    imDbId: string;
    genre: string;
}

export type CommentDto = {
  id: string;
  title: string;
  content: string;
  movieId: string;
  username: string;
  publishedAt: string;
}

export type RegisterMovie = z.infer<typeof movieSchema>

export type NewComment = z.infer<typeof commentSchema> & {
  movieId: string;
  userId: string;
}