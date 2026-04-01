import './SearchSection.css'
import { useContext } from 'react'
import MoviesContext from '../../context/MoviesContext'

function SearchSection() {
  const { allMovies } = useContext(MoviesContext)
  const recommendedMovies = allMovies.slice(0, 4)

  return (
    <section className="search-section">
      <h2>Te podría gustar:</h2>
      <div className="recommendations-carousel">
        {recommendedMovies.map(movie => (
          <div key={movie.id} className="movie-card-item">
            <img 
              src={movie.image} 
              alt={movie.title}
              className="movie-image"
            />
            <h3>{movie.title}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SearchSection
