import type { MovieDto } from "@/models/movie.models"
import type { FunctionComponent } from "react"
import { Card } from "./ui/card"

const MovieCard: FunctionComponent<{ movie: MovieDto, onClick: () => void }> = ({ movie, onClick }) => {
  return (
    <Card className="w-64 flex flex-col pt-0 hover:cursor-pointer hover:scale-105 transition-transform" onClick={onClick}>
      <img src={movie.posterUrl} alt={movie.name} className="w-full h-64 object-cover rounded-t-xl" />
      <div className="p-2">
        <h2 className="text-lg font-bold">{movie.name} ({movie.year})</h2>
        <p className="text-sm text-gray-600">{movie.genre}</p>
      </div>
    </Card>
  )
}

export default MovieCard;