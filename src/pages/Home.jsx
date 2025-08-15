import React, { useState } from 'react'
import axios from 'axios'
import SearchBar from '../components/SearchBar.jsx'
import MovieList from '../components/MovieList.jsx'

export default function Home() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const API_KEY = import.meta.env.VITE_OMDB_API_KEY

  const fetchMovies = async (query) => {
    if (!API_KEY) {
      setError('Missing OMDb API key. Create a .env.local file with VITE_OMDB_API_KEY=YOUR_KEY')
      return
    }
    setLoading(true)
    setError('')
    try {
      const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
      const res = await axios.get(url)
      if (res.data.Response === 'True') {
        setMovies(res.data.Search)
      } else {
        setMovies([])
        setError(res.data.Error || 'No results found')
      }
    } catch (err) {
      console.error(err)
      setError('Failed to fetch movies. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <SearchBar onSearch={fetchMovies} />
      {loading && <p className="text-center text-gray-300">Loading...</p>}
      {error && <p className="text-center text-red-400">{error}</p>}
      {!loading && !error && <MovieList movies={movies} />}
    </div>
  )
}
