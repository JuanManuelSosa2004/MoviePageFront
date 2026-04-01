import './Sidebar.css'
import { useContext } from 'react'
import MoviesContext from '../../context/MoviesContext'

const GENRES = [
  { id: 'accion', label: 'Acción' },
  { id: 'aventura', label: 'Aventura' },
  { id: 'animacion', label: 'Animación' },
  { id: 'cinenero', label: 'Cine negro' },
  { id: 'comedia', label: 'Comedia' },
  { id: 'crimen', label: 'Crimen' },
  { id: 'drama', label: 'Drama' },
  { id: 'familia', label: 'Familia' },
  { id: 'fantasia', label: 'Fantasía' },
  { id: 'historia', label: 'Historia' },
  { id: 'horror', label: 'Horror' },
  { id: 'misterio', label: 'Misterio' },
  { id: 'thriller', label: 'Thriller' },
]

function Sidebar() {
  const { selectedGenre, setSelectedGenre } = useContext(MoviesContext)

  const handleGenreClick = (genreId) => {
    setSelectedGenre(selectedGenre === genreId ? null : genreId)
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <h2>Géneros</h2>
        <ul className="genres-list">
          {GENRES.map(genre => (
            <li key={genre.id}>
              <button
                className={`genre-btn ${selectedGenre === genre.id ? 'active' : ''}`}
                onClick={() => handleGenreClick(genre.id)}
              >
                <span className="checkbox">{selectedGenre === genre.id ? '✓' : ''}</span>
                {genre.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

export default Sidebar
