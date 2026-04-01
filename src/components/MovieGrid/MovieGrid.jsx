import './MovieGrid.css'
import { useContext } from 'react'
import MoviesContext from '../../context/MoviesContext'

function MovieGrid() {
  const { movies } = useContext(MoviesContext)

  return (
    <section className="movie-grid-section">
      <h2>Busqueda</h2>
      {movies.length === 0 ? (
        <div className="no-results">
          <p>No se encontraron películas con esos criterios</p>
        </div>
      ) : (
        <div className="movies-grid">
          {movies.map(movie => (
            <div key={movie.id} className="movie-card">
              <div className="movie-card-image">
                <img 
                  src={movie.image} 
                  alt={movie.title}
                />
                <div className="movie-card-overlay">
                  <button className="play-btn">▶</button>
                </div>
              </div>
              <div className="movie-card-info">
                <h3>{movie.title}</h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default MovieGrid
