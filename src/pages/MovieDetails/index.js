import {Component} from 'react'
import './index.css'

const API_KEY = 'YOUR_API_KEY'

class MovieDetails extends Component {
  state = {
    movieDetails: {},
    castDetails: [],
  }

  componentDidMount() {
    this.getMovieDetails()
  }

  getMovieDetails = async () => {
    const {match} = this.props
    const {id} = match.params

    const movieResponse = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`,
    )
    const movieData = await movieResponse.json()

    const castResponse = await fetch(
      `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
    )
    const castData = await castResponse.json()

    this.setState({
      movieDetails: movieData,
      castDetails: castData.cast || [],
    })
  }

  render() {
    const {movieDetails, castDetails} = this.state
    const {
      title,
      poster_path,
      vote_average,
      runtime,
      release_date,
      overview,
      genres = [],
    } = movieDetails

    const imageUrl = poster_path
      ? `https://image.tmdb.org/t/p/w500${poster_path}`
      : ''

    return (
      <div className="movie-details-container">
        <img src={imageUrl} alt={title} />
        <h1>{title}</h1>
        <p>{vote_average}</p>
        <p>{runtime}</p>
        <p>{genres.map(each => each.name).join(', ')}</p>
        <p>{release_date}</p>
        <p>{overview}</p>

        <h2>Cast</h2>
        <div className="cast-grid">
          {castDetails.map(eachCast => (
            <div key={eachCast.id} className="cast-card">
              <img
                src={
                  eachCast.profile_path
                    ? `https://image.tmdb.org/t/p/w500${eachCast.profile_path}`
                    : ''
                }
                alt={eachCast.original_name}
              />
              <p>{eachCast.original_name}</p>
              <p>{eachCast.character}</p>
            </div>
          ))}
        </div>
      </div>
    )
  }
}

export default MovieDetails
