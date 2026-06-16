import {Switch, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import PopularMovies from './pages/PopularMovies'
import TopRatedMovies from './pages/TopRatedMovies'
import UpcomingMovies from './pages/UpcomingMovies'
import SearchMovies from './pages/SearchMovies'
import MovieDetails from './pages/MovieDetails'
import './App.css'

const App = () => (
  <>
    <Navbar />
    <Switch>
      <Route exact path="/" component={PopularMovies} />
      <Route exact path="/top-rated" component={TopRatedMovies} />
      <Route exact path="/upcoming" component={UpcomingMovies} />
      <Route exact path="/search/:query" component={SearchMovies} />
      <Route exact path="/movie/:id" component={MovieDetails} />
    </Switch>
  </>
)

export default App
