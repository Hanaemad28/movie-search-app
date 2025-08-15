import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

export default function MovieDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const API_KEY = import.meta.env.VITE_OMDB_API_KEY

  useEffect(() => {
    const fetchDetails = async () => {
      if (!API_KEY) {
        setError('Missing OMDb API key. Create a .env.local file with VITE_OMDB_API_KEY=YOUR_KEY')
        setLoading(false)
        return
      }
      try {
        const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`)
        if (res.data && res.data.Response !== 'False') {
          setMovie(res.data)
        } else {
          setError(res.data?.Error || 'Movie not found')
        }
      } catch (e) {
        setError('Failed to load movie details')
      } finally {
        setLoading(false)
      }
    }
    fetchDetails()
  }, [id, API_KEY])

  if (loading) return <p className="text-center text-gray-300">Loading...</p>
  if (error) return (
    <div className="p-6 max-w-4xl mx-auto">
      <Link to="/" className="text-yellow-400 underline mb-4 inline-block">← Back</Link>
      <p className="text-red-400">{error}</p>
    </div>
  )

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Link to="/" className="text-yellow-400 underline mb-4 inline-block">← Back</Link>
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder.png'}
          alt={movie.Title}
          className="w-64 rounded-xl"
        />
        <div>
          <h1 className="text-3xl font-bold mb-2">{movie.Title}</h1>
          <p className="text-gray-400 mb-2">{movie.Year} {movie.Genre ? `| ${movie.Genre}` : ''}</p>
          <p className="mb-4">{movie.Plot}</p>
          {movie.imdbRating && <p className="text-yellow-400 font-semibold">⭐ {movie.imdbRating}</p>}
          {movie.Runtime && <p className="text-gray-300 mt-2">⏱ {movie.Runtime}</p>}
          {movie.Director && <p className="text-gray-300 mt-2">🎬 {movie.Director}</p>}
          {movie.Actors && <p className="text-gray-300 mt-2">👥 {movie.Actors}</p>}
        </div>
      </div>
    </div>
  )
}
