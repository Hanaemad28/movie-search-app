import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import MovieDetails from './pages/MovieDetails.jsx'

export default function App() {
  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <nav className="p-4 bg-gray-800 shadow-md flex justify-between">
        <Link to="/" className="text-2xl font-bold text-yellow-400">MovieSearch</Link>
        <a
          className="text-sm text-gray-300 hover:text-white"
          href="https://www.omdbapi.com/apikey.aspx"
          target="_blank" rel="noreferrer"
          title="Get a free OMDb API key"
        >
          Get OMDb API Key
        </a>
      </nav>
      <main className="max-w-6xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </main>
    </div>
  )
}
