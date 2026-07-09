import React from 'react'

export default function Navbar({ searchTerm, onSearchChange }) {
  return (
    <nav className="bg-slate-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">📰</span>
          <h1 className="text-xl font-bold tracking-wide">
            Sport<span className="text-orange-400">News</span>
          </h1>
        </div>

        <div className="w-full sm:w-80">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari berita olahraga..."
            className="w-full px-4 py-2 rounded-lg text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 placeholder:text-slate-400"
          />
        </div>
      </div>
    </nav>
  )
}
