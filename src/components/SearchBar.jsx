import React, { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) onSearch(query.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="flex justify-center mb-6">
      <input
        type="text"
        placeholder="Search for a movie..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="p-3 w-72 md:w-96 rounded-l bg-gray-700 text-white outline-none"
      />
      <button type="submit" className="bg-yellow-400 text-black px-4 rounded-r font-medium">
        Search
      </button>
    </form>
  )
}
