
import { useParams, useNavigate } from "react-router-dom";
import { books } from "./ProductList";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const book = books.find((item) => item.id === id);

  if (!book) {
    return (
      <section className="detail-section">
        <h1>Buku tidak ditemukan</h1>
        <button onClick={() => navigate("/books")}>
          Kembali ke Koleksi
        </button>
      </section>
    );
  }

  const coverImage =
    book.title === "Bumi"
      ? "https://books.google.com/books/content?id=BsU8DwAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api"
      : `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;

  return (
    <section className="detail-section">
      <button
        className="back-button"
        onClick={() => navigate("/books")}
      >
        ← Kembali ke Koleksi
      </button>

      <div className="detail-container">
        <div className={`detail-cover book-cover ${book.color}`}>
          <img
            className="book-cover-image"
            src={coverImage}
            alt={`Sampul buku ${book.title}`}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <div className="detail-info">
          <p className="book-category">{book.category}</p>

          <h1>{book.title}</h1>

          <p className="book-author">Oleh {book.author}</p>

          <div className="detail-rating">
            ⭐ {book.rating} / 5
          </div>

          <p>{book.description}</p>

          <div className="book-details">
            <p><strong>Tahun Terbit:</strong> {book.year}</p>
            <p><strong>Jumlah Halaman:</strong> {book.pages}</p>
            <p><strong>ISBN:</strong> {book.isbn}</p>
          </div>

          <blockquote>{book.quote}</blockquote>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
