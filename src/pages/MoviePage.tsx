import { useGetMovieByIdQuery } from "@/store/api/movie.api";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CommentForm } from "@/components/CommentForm";
import { useAuth } from "@/hooks/auth.hooks";
import { AspectRatio } from "@/components/ui/aspect-ratio";

export const MoviePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const { movieId } = useParams<{ movieId: string }>();

  const { data: movie, isLoading, isError, isUninitialized } = useGetMovieByIdQuery(
    { id: movieId! },
    { skip: !movieId }
  );

  useEffect(() => {
    if (!isUninitialized) return;
    if (!isLoading && isError) {
      navigate("/not-found", { replace: true });
    }
  }, [movie, isError, navigate, isLoading, isUninitialized]);

  if (isLoading) return <p className="text-muted-foreground text-center mt-10">Loading movie details...</p>;
  if (!movie) return <p className="text-destructive text-center mt-10">Movie not found.</p>;

  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-col md:flex-row gap-10">
        {/* Movie Poster */}
        <div className="md:w-1/3 flex justify-center">
        <AspectRatio ratio={2 / 3}>
          <img
            src={movie.posterUrl}
            alt={movie.name}
            className="w-full h-auto rounded-xl shadow-lg border border-border"
          />
        </AspectRatio>
        </div>

        {/* Movie Info & Comments */}
        <div className="md:w-2/3 flex flex-col items-center gap-8">
          {/* Movie Info */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-3xl font-bold tracking-tight">
                {movie.name} <span className="text-muted-foreground">({movie.year})</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-3 font-medium">{movie.genre}</p>
              <p className="leading-relaxed text-foreground">{movie.plot}</p>
            </CardContent>
          </Card>

          {/* Comments */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold">Comments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Comment List */}
              <div className="space-y-4">
                <div className="p-4 rounded-lg border border-border bg-muted/30">
                  <p className="text-foreground">Great movie with an intriguing plot!</p>
                  <span className="text-sm text-muted-foreground">– User123</span>
                </div>
                <div className="p-4 rounded-lg border border-border bg-muted/30">
                  <p className="text-foreground">A masterpiece by Christopher Nolan.</p>
                  <span className="text-sm text-muted-foreground">– MovieFan</span>
                </div>
              </div>
            </CardContent>
          </Card>
          {/* Comment Form */}
          <CommentForm
            className="w-2/3 ml-auto"
            isAuthenticated={isAuthenticated}
            onSubmit={(comment, title) => {
              console.log("New comment submitted:", { comment, title });
            }}
          />
        </div>
      </div>
    </div>
  );
};
