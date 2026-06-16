import {Link} from 'react-router-dom'
import './index.css'

const MovieCard = props => {
  const {movie} = props
  const {id, title, poster_path, vote_average} = movie

  const imageUrl = poster_path
    ? `https://image.tmdb.org/t/p/w500${poster_path}`
    : ''

  return (
    <div className="movie-card">
      <img src={imageUrl} alt={title} />
      <h1>{title}</h1>
      <p>{vote_average}</p>
      <Link to={`/movie/${id}`}>
        <button type="button">View Details</button>
      </Link>
    </div>
  )
}

export default MovieCard
