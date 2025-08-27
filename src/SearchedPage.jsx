import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function SearchedPage() {
  const [books, setBooks] = useState([]);
  const { bookname } = useParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!bookname) return;

    setLoading(true);
    setError(null);

    fetch(`https://openlibrary.org/search.json?title=${bookname}`)
      .then(res => {
        if (!res.ok) {
          throw new Error("API is not responding");
        }
        return res.json();
      })
      .then(data => {
        setBooks(data.docs || []);
        setLoading(false);
      })
      .catch(() => {
        setError("⚠️ Network error. Please check your internet or try again later.");
        setLoading(false);
      });
  }, [bookname]);

  if (loading) return <p id="loading">⏳ Loading books...</p>;
  if (error) return <p id="error">{error}</p>;

  return (
    <div id="searched-page">
      {!loading && books.length === 0 && bookname && (
        <p id="no-results">❌ No books available for "{bookname}"</p>
      )}

      <ul id="book-list">
        {books.map((book, index) => (
          <li key={index} className="book-card">
            <img
              src={
                book.cover_i
                  ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                  : "https://via.placeholder.com/100x150?text=Not+Available"
              }
              alt={book.title || "No Title"}
              className="book-cover"
            />
            <h3 className="book-title">{book.title || "Untitled"}</h3>
            <p className="book-author">
              Author: {book.author_name?.join(", ") || "Unknown"}
            </p>
            <p className="book-year">
              First Published: {book.first_publish_year || "N/A"}
            </p>
            <p className="book-publisher">
              Publisher: {book.publisher?.[0] || "N/A"}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchedPage;
