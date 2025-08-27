import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [bookname, setBookname] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (bookname.trim() === "") {
      setError("❌ Please enter a book title before searching.");
    } else {
      setError("");
      navigate(`/findingPage/${bookname}`);
    }
  };

  return (
    <div id="navbar">
      <h1 id="nav-title">📚 Book Finder</h1>
      <div id="nav-search-box">
        <input 
          id="nav-search-input"
          type="text"
          value={bookname}
          onChange={(e) => setBookname(e.target.value)}
          placeholder="Enter a book title"
        />
        <button id="nav-search-button" onClick={handleSearch}>
          Search
        </button>
      </div>
      {error && <p id="nav-error">{error}</p>}
    </div>
  );
};

export default Navbar;
