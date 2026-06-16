import {Component} from 'react'
import MovieCard from '../../components/MovieCard'
import './index.css'

const upcomingMoviesURL =
  'https://api.themoviedb.org/3/movie/upcoming?api_key=YOUR_API_KEY&language=en-US&page=1'

class UpcomingMovies extends Component {
  state = {
    movies: [],
  }

  componentDidMount() {
    this.getMovies()
  }

  getMovies = async () => {
    const response = await fetch(upcomingMoviesURL)
    const data = await response.json()
    this.setState({movies: data.results || []})
  }

  render() {
    const {movies} = this.state

    return (
      <div>
        <h1>Upcoming</h1>
        <div className="movies-grid">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    )
  }
}

export default UpcomingMovies
