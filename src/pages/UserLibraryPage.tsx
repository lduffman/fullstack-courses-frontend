import MovieCard from "@/components/MovieCart";
import { useUser } from "@/hooks/user.hooks";
import { useGetLibraryMoviesQuery } from "@/store/api/library.api";
import { useAppSelector } from "@/store/redux.hooks";
import { useCallback, type FunctionComponent } from "react";
import { useNavigate } from "react-router-dom";

type OmdbMovie = {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export const UserLibraryPage: FunctionComponent = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  const { movies: libMovies } = useAppSelector(state => state.library);

  useGetLibraryMoviesQuery({ libraryId: user?.libraryId ?? ""}, {
    skip: !user?.libraryId
  });

  const handleOnClick = useCallback((id: string) => {
    console.log("Clicked movie with id:", id);
    navigate(`/movies/${id}`);
  }, [navigate]);

  return (
    <div className="w-full flex flex-col items-center p-4">
      <h1 className="text-2xl font-bold mb-4">My Movie Library</h1>
        {libMovies.length === 0 && (<p>Your library is empty. Start adding some movies!</p>)}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 py-4">
        {libMovies.map((entity) => (
          <MovieCard key={entity.movie.id} movie={entity.movie} onClick={() => handleOnClick(entity.movie.id)} />
        ))}
      </div>
    </div>
  );
};