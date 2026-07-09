# UAS - Raflesia (2503311527)

Project sederhana ReactJS untuk menampilkan data berita olahraga (sebagai "product")
dari API: https://fakenews.squirro.com/news/sport

## Fitur
- Menampilkan data product/berita dari API
- Fitur search/pencarian data berita
- Styling menggunakan Tailwind CSS (responsive)
- Navbar dan Footer

## Cara Menjalankan

```bash
npm install
npm run dev
```

Lalu buka http://localhost:5173 di browser.

## Struktur Project
```
src/
  components/
    Navbar.jsx
    Footer.jsx
    ProductCard.jsx
  App.jsx
  main.jsx
  index.css
```

## Catatan
Mapping field data (title, abstract, author, dll) di `App.jsx` dan `ProductCard.jsx`
dibuat fleksibel karena struktur JSON pasti dari API belum terverifikasi langsung
(sandbox tidak memiliki akses internet ke domain tersebut). Jika field yang tampil
tidak sesuai, sesuaikan nama key pada `ProductCard.jsx` dan filter pencarian di
`App.jsx` mengikuti struktur JSON asli yang dikembalikan API.
