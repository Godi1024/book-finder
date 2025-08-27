import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MainPage = () => {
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
    <div id="main-page">
      <h1 id="app-title">📚 Book Finder</h1>
      <div id="search-box">
        <input 
          id="search-input"
          type="text"
          value={bookname}
          onChange={(e) => setBookname(e.target.value)}
          placeholder="Enter a book title"
        />
        <button id="search-button" onClick={handleSearch}>Search</button>
      </div>

      {error && <p id="input-error">{error}</p>}
    </div>
  );
};

export default MainPage;
