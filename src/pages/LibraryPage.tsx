import MovieCard from "@/components/MovieCart";
import type { MovieDto } from "@/models/movie.models";
import { useLazyGetAllMoviesQuery } from "@/store/api/movie.api";
import { useCallback, useEffect, useState, type FunctionComponent } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

type OmdbMovie = {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}


export const LibraryPage: FunctionComponent = () => {
  const navigate = useNavigate();
  const [getAllMovies, { isLoading }] = useLazyGetAllMoviesQuery();
  
  const [movies, setMovies] = useState<MovieDto[]|undefined>(undefined);

  useEffect(() => {
    if (movies) return;
    getAllMovies().unwrap()
      .then((response) => {
        console.log("Fetched all movies:", response);
        setMovies(response);
      })
      .catch((error) => {
        toast.error("An error occurred while fetching movies.");
        console.error("Failed to fetch all movies:", error);
      });
  }, [getAllMovies, movies]);

  const handleOnClick = useCallback((id: string) => {
    console.log("Clicked movie with id:", id);
    navigate(`/movies/${id}`);
  }, [navigate]);

  return (
    <div className="w-full flex flex-col items-center p-4">
      <h1 className="text-2xl font-bold mb-4">My Movie Library</h1>
        {(!movies || movies?.length === 0) && (<p>Your library is empty. Start adding some movies!</p>)}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 py-4">
        {movies && movies.map((entity) => (
          <MovieCard key={entity.id} movie={entity} onClick={() => handleOnClick(entity.id)} />
        ))}
      </div>
    </div>
  );
};