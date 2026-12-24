
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { books } from "./ProductList";
import BookCard from "../components/BookCard";

function Home() {
  useEffect(() => {
    console.log("Halaman Home berhasil ditampilkan");
  }, []);

  return (
    <main>
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-label">WELCOME TO BOOKSPACE</p>

          <h1>
            Discover Your Next
            <span> Favorite Book.</span>
          </h1>

          <p>
            Jelajahi berbagai koleksi buku menarik yang dapat
            menemani perjalanan, menambah wawasan, dan memberikan inspirasi.
          </p>

          <Link to="/books" className="primary-button">
            Jelajahi Koleksi →
          </Link>
        </div>

        <div className="hero-decoration">
          <div className="hero-book">
            <span>BOOKSPACE</span>
            <h2>Stories<br />That Stay<br />With You.</h2>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <p className="hero-label">HANDPICKED FOR YOU</p>
          <h2>Buku Pilihan</h2>
          <p>Beberapa rekomendasi buku yang bisa kamu baca.</p>
        </div>

        <div className="books-grid">
          {books.slice(0, 3).map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

        <div className="view-all">
          <Link to="/books" className="secondary-button">
            Lihat Semua Buku →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
