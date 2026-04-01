import { createContext, useState, useCallback } from 'react'

const MoviesContext = createContext()

// Películas de ejemplo
const SAMPLE_MOVIES = [
  { id: 1, title: 'Desterrados del Cielo', image: 'https://via.placeholder.com/200x300?text=Desterrados', genre: 'accion' },
  { id: 2, title: 'Saúl - El Joven Pretendiente', image: 'https://via.placeholder.com/200x300?text=Saul', genre: 'drama' },
  { id: 3, title: 'La Guerra Primitiva', image: 'https://via.placeholder.com/200x300?text=Guerra', genre: 'accion' },
  { id: 4, title: 'El Valiente', image: 'https://via.placeholder.com/200x300?text=Valiente', genre: 'aventura' },
  { id: 5, title: 'El Cazador', image: 'https://via.placeholder.com/200x300?text=Cazador', genre: 'accion' },
  { id: 6, title: 'Noche de Terror', image: 'https://via.placeholder.com/200x300?text=Terror', genre: 'horror' },
  { id: 7, title: 'Río Profundo', image: 'https://via.placeholder.com/200x300?text=Rio', genre: 'aventura' },
  { id: 8, title: 'La Última Puerta', image: 'https://via.placeholder.com/200x300?text=Puerta', genre: 'misterio' },
  { id: 9, title: 'Risos de Fuego', image: 'https://via.placeholder.com/200x300?text=Fuego', genre: 'fantasía' },
  { id: 10, title: 'El Espejo Oscuro', image: 'https://via.placeholder.com/200x300?text=Espejo', genre: 'thriller' },
  { id: 11, title: 'Sombras del Pasado', image: 'https://via.placeholder.com/200x300?text=Sombras', genre: 'drama' },
  { id: 12, title: 'Viaje al Centro', image: 'https://via.placeholder.com/200x300?text=Viaje', genre: 'aventura' },
]

export const MoviesProvider = ({ children }) => {
  const [selectedGenre, setSelectedGenre] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [movies] = useState(SAMPLE_MOVIES)

  const filteredMovies = useCallback(() => {
    return movies.filter(movie => {
      const matchesGenre = !selectedGenre || movie.genre === selectedGenre
      const matchesSearch = !searchQuery || 
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesGenre && matchesSearch
    })
  }, [movies, selectedGenre, searchQuery])

  const value = {
    movies: filteredMovies(),
    selectedGenre,
    setSelectedGenre,
    searchQuery,
    setSearchQuery,
    allMovies: movies,
  }

  return (
    <MoviesContext.Provider value={value}>
      {children}
    </MoviesContext.Provider>
  )
}

export default MoviesContext
