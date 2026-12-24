
import { Link } from "react-router-dom";

function BookCard({ book }) {
  const coverImage =
    book.title === "Bumi"
      ? "https://books.google.com/books/content?id=BsU8DwAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api"
      : `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`;

  return (
    <div className="book-card">
      <Link to={`/books/${book.id}`}>
        <div className={`book-cover ${book.color}`}>
          <img
            className="book-cover-image"
            src={coverImage}
            alt={`Sampul buku ${book.title}`}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      </Link>

      <div className="book-info">
        <p className="book-category">{book.category}</p>

        <h3>{book.title}</h3>

        <p className="book-author">{book.author}</p>

        <div className="book-card-bottom">
          <span>⭐ {book.rating}</span>

          <Link to={`/books/${book.id}`}>
            Lihat Detail →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
