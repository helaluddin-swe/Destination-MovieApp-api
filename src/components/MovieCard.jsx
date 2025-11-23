import "../css/MovieCard.css"
import { IMAGE_BASE_URL } from "../services/api"

const MovieCard = ({movie}) => {
  return (
    <div className="mainCard">
        <div className="imgD">
            <img src={`${IMAGE_BASE_URL}${movie.poster_path}`} alt={movie?.title} />
        </div>
        <div className="textD">
            <h3>{movie.title}</h3>
            <p>{movie.release_Date}</p>
        </div>
      
    </div>
  )
}

export default MovieCard
