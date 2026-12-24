
import { useState } from "react";
import BookCard from "../components/BookCard";

export const books = [
  {
    id: "1",
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    category: "Novel",
    year: 2017,
    rating: 4.8,
    pages: 379,
    isbn: "9786024246945",
    color: "brown",
    description:
      "Novel ini menceritakan perjuangan, kehilangan, dan kisah keluarga yang berkaitan dengan peristiwa sejarah Indonesia.",
    quote: "Setiap orang punya cerita yang tidak selalu bisa diceritakan."
  },
  {
    id: "2",
    title: "Filosofi Teras",
    author: "Henry Manampiring",
    category: "Pengembangan Diri",
    year: 2018,
    rating: 4.7,
    pages: 320,
    isbn: "9786233463034",
    color: "cream",
    description:
      "Buku yang membahas filosofi Stoisisme dan cara menerapkannya untuk menghadapi kehidupan sehari-hari.",
    quote: "Kita tidak bisa mengendalikan semua hal, tetapi kita bisa mengendalikan respons kita."
  },
  {
    id: "3",
    title: "Bumi",
    author: "Tere Liye",
    category: "Fantasi",
    year: 2014,
    rating: 4.8,
    pages: 440,
    isbn: "9786020332956",
    color: "dark",
    description:
      "Novel fantasi tentang petualangan Raib, Seli, dan Ali menjelajahi dunia paralel.",
    quote: "Petualangan selalu dimulai dari keberanian."
  },
  {
    id: "4",
    title: "Atomic Habits",
    author: "James Clear",
    category: "Pengembangan Diri",
    year: 2018,
    rating: 4.9,
    pages: 320,
    isbn: "9780735211292",
    color: "brown",
    description:
      "Buku yang menjelaskan bagaimana perubahan kecil dan kebiasaan sederhana dapat menghasilkan perubahan besar.",
    quote: "Perubahan kecil dapat memberikan hasil yang luar biasa."
  },
  {
    id: "5",
    title: "Pulang",
    author: "Tere Liye",
    category: "Novel",
    year: 2015,
    rating: 4.7,
    pages: 400,
    isbn: "9786020822129",
    color: "cream",
    description:
      "Novel yang menceritakan perjalanan hidup, keluarga, persahabatan, dan perjuangan seseorang.",
    quote: "Pada akhirnya, setiap perjalanan memiliki tempat untuk pulang."
  },
  {
    id: "6",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Keuangan",
    year: 2020,
    rating: 4.8,
    pages: 256,
    isbn: "9780857197689",
    color: "dark",
    description:
      "Buku yang membahas hubungan antara perilaku manusia, pola pikir, dan cara mengelola uang.",
    quote: "Mengelola uang bukan hanya tentang pengetahuan, tetapi juga perilaku."
  }
];

function ProductList() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");

  const filteredBooks = books.filter((book) => {
    const matchSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      category === "Semua" || book.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <section className="products-section">
      <div className="section-heading">
        <p className="hero-label">OUR BOOK COLLECTION</p>
        <h1>Koleksi Buku</h1>
        <p>Temukan buku yang sesuai dengan minat dan ceritamu.</p>
      </div>

      <div className="product-controls">
        <input
          type="text"
          placeholder="Cari judul atau penulis buku..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Semua">Semua Kategori</option>
          <option value="Novel">Novel</option>
          <option value="Pengembangan Diri">Pengembangan Diri</option>
          <option value="Fantasi">Fantasi</option>
          <option value="Keuangan">Keuangan</option>
        </select>
      </div>

      <div className="books-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))
        ) : (
          <p className="empty-message">Buku tidak ditemukan.</p>
        )}
      </div>
    </section>
  );
}

export default ProductList;
