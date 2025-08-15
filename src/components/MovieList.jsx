import React from 'react'
import MovieCard from './MovieCard.jsx'

export default function MovieList({ movies }) {
  if (!movies?.length) return null
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {movies.map((m) => (
        <MovieCard key={m.imdbID} movie={m} />
      ))}
    </div>
  )
}
