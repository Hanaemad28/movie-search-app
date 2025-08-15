import React from 'react'
import { Link } from 'react-router-dom'

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.imdbID}`} className="bg-gray-800 rounded-2xl shadow hover:scale-105 transition p-2 block">
      <img
        src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder.png'}
        alt={movie.Title}
        className="w-full h-80 object-cover rounded-xl"
        loading="lazy"
      />
      <h3 className="mt-3 font-bold text-lg line-clamp-2">{movie.Title}</h3>
      <p className="text-sm text-gray-400">{movie.Year}</p>
    </Link>
  )
}
