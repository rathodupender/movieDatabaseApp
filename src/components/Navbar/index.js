import {useState} from 'react'
import {Link, useHistory} from 'react-router-dom'
import './index.css'

const Navbar = () => {
  const [searchText, setSearchText] = useState('')
  const history = useHistory()

  const onSearch = event => {
    event.preventDefault()
    if (searchText.trim() !== '') {
      history.push(`/search/${searchText}`)
    }
  }

  return (
    <nav className="navbar">
      <h1>movieDB</h1>

      <div className="nav-links">
        <Link to="/">Popular</Link>
        <Link to="/top-rated">Top Rated</Link>
        <Link to="/upcoming">Upcoming</Link>
      </div>

      <form onSubmit={onSearch}>
        <label htmlFor="searchInput">Search</label>
        <input
          id="searchInput"
          type="text"
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </nav>
  )
}

export default Navbar
