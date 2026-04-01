import './Header.css'
import { useContext } from 'react'
import MoviesContext from '../../context/MoviesContext'

function Header() {
  const { searchQuery, setSearchQuery } = useContext(MoviesContext)

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value)
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>MF</h1>
          <p>MoodFlix</p>
        </div>
        
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Buscar..." 
            value={searchQuery}
            onChange={handleSearchChange}
            className="search-input"
          />
          <button className="search-btn">
            <span>🔍</span>
          </button>
        </div>

        <div className="user-section">
          <button className="user-btn">👤</button>
          <div className="user-menu">
            <p>juanisaaq</p>
            <small>Cerrar sesión</small>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
