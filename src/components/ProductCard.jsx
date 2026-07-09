import React from 'react'

export default function ProductCard({ item }) {
  const title = item.title || item.headline || 'Tanpa Judul'
  const summary = item.abstract || item.summary || item.body || 'Tidak ada deskripsi.'
  const author = item.author || item.byline || 'Anonim'
  const date = item.published || item.date || ''

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col border border-slate-100">
      <div className="p-5 flex flex-col flex-1">
        <span className="inline-block text-xs font-semibold text-orange-500 uppercase tracking-wide mb-2">
          Sport
        </span>
        <h2 className="text-lg font-bold text-slate-800 mb-2 line-clamp-3">
          {title}
        </h2>
        <p className="text-sm text-slate-600 mb-4 line-clamp-3 flex-1">
          {summary}
        </p>
        <div className="flex items-center justify-between text-xs text-slate-400 border-t pt-3 mt-auto">
          <span>✍️ {author}</span>
          {date && <span>{date}</span>}
        </div>
      </div>
    </div>
  )
}
