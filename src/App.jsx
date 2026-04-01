import './App.css'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import SearchSection from './components/SearchSection/SearchSection'
import MovieGrid from './components/MovieGrid/MovieGrid'
import { MoviesProvider } from './context/MoviesContext'

function App() {
  return (
    <MoviesProvider>
      <div className="app-container">
        <Header />
        <div className="content-wrapper">
          <Sidebar />
          <main className="main-content">
            <SearchSection />
            <MovieGrid />
          </main>
        </div>
      </div>
    </MoviesProvider>
  )
}

export default App
