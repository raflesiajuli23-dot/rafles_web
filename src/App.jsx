import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ProductCard from './components/ProductCard.jsx'

const API_URL = 'https://fakenews.squirro.com/news/sport'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const res = await fetch(API_URL)
        if (!res.ok) {
          throw new Error(`Gagal mengambil data (status ${res.status})`)
        }
        const data = await res.json()

        // API mengembalikan objek dengan key seperti 'items' / 'results' / 'data'
        const list =
          data.items || data.results || data.data || (Array.isArray(data) ? data : [])

        setProducts(list)
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const filteredProducts = products.filter((item) => {
    const title = (item.title || item.headline || '').toLowerCase()
    const summary = (item.abstract || item.summary || item.body || '').toLowerCase()
    const term = searchTerm.toLowerCase()
    return title.includes(term) || summary.includes(term)
  })

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-1">
          Berita Olahraga Terbaru
        </h2>
        <p className="text-slate-500 mb-6">
          Menampilkan {filteredProducts.length} dari {products.length} berita
        </p>

        {loading && (
          <div className="text-center py-20 text-slate-500">
            Memuat data...
          </div>
        )}

        {error && (
          <div className="text-center py-20 text-red-500">
            Terjadi kesalahan: {error}
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            Tidak ada berita yang cocok dengan pencarian.
          </div>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((item, index) => (
              <ProductCard key={item.id || index} item={item} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default App
