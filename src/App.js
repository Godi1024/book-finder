import './BookFinder.css';
import Navbar from './Navbar';
import SearchedPage from './SearchedPage';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div id="app-container">
      {/* Navbar always visible */}
      <Navbar />

      {/* Routes below Navbar */}
      <Routes>
        <Route path="/" element={<p id="welcome-msg"></p>} />
        <Route path="/findingPage/:bookname" element={<SearchedPage />} />
      </Routes>
    </div>
  );
}

export default App;
