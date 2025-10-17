import z from "zod";

export const movieSchema = z.object({
  name: z.string(),
  year: z.string().regex(/^\d{4}$/, { message: "Year must be a 4-digit number" }),
  plot: z.string().optional(),
  posterUrl: z.url().optional(),
  imDbId: z.string(),
  genre: z.string()
});

export const commentSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }),
  content: z.string().min(1, { message: "Content is required" }),
});