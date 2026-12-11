import { useState } from 'react';
import './App.css';

export default function App() {
  const [search, setSearch] = useState('');

  const handleSearch = () => {
    if (search.trim()) {
      window.location.href =
        `https://www.google.com/search?q=${encodeURIComponent(search)}`;
    }
  };

  return (
    <div className="page">
      <header>
        <a href="https://mail.google.com">Gmail</a>
        <a href="https://images.google.com">Images</a>
      </header>

      <main>
        <h1 className="logo">
          <span>G</span><span>o</span><span>o</span>
          <span>g</span><span>l</span><span>e</span>
        </h1>

        <div className="search-box">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search Google or type a URL"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>

        <div className="buttons">
          <button onClick={handleSearch}>Google Search</button>
          <button onClick={handleSearch}>I'm Feeling Lucky</button>
        </div>
      </main>

      <footer>India</footer>
    </div>
  );
}