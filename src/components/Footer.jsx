import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-10">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
        <p>&copy; {new Date().getFullYear()} SportNews. Semua hak cipta dilindungi.</p>
        <p className="text-slate-400">UAS - Raflesia (2503311527)</p>
      </div>
    </footer>
  )
}
