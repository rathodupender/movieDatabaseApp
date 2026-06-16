import {Component} from 'react'
import MovieCard from '../../components/MovieCard'
import './index.css'

const API_KEY = 'YOUR_API_KEY'

class SearchMovies extends Component {
  state = {
    movies: [],
  }

  componentDidMount() {
    this.getSearchResults()
  }

  componentDidUpdate(prevProps) {
    if (prevProps.match.params.query !== this.props.match.params.query) {
      this.getSearchResults()
    }
  }

  getSearchResults = async () => {
    const {query} = this.props.match.params
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=1`,
    )
    const data = await response.json()
    this.setState({movies: data.results || []})
  }

  render() {
    const {movies} = this.state

    return (
      <div>
        <h1>Search Results</h1>
        <div className="movies-grid">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    )
  }
}

export default SearchMovies
