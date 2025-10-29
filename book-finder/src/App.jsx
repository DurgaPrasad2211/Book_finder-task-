import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import Favorites from "./components/Favorites";
import Pagination from "./components/Pagination";

function App() {
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // ✅ Load favorites from localStorage on startup
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  });

  // ✅ Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // 🔍 Search handler
  const handleSearch = async (query, page = 1) => {
    if (!query.trim()) {
      setBooks([]);
      setError("");
      return;
    }

    setSearchQuery(query);
    setLoading(true);
    setError("");
    setBooks([]);

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(
          query
        )}&page=${page}`
      );
      const data = await response.json();

      if (data.docs.length === 0) {
        setError("No books found. Try a different title.");
      } else {
        setBooks(data.docs);
      }
    } catch (err) {
      setError("Failed to fetch books. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // ❤️ Add/Remove favorites
  const handleFavorite = (book) => {
    const isFavorite = favorites.some((fav) => fav.key === book.key);
    if (isFavorite) {
      setFavorites(favorites.filter((fav) => fav.key !== book.key));
    } else {
      setFavorites([...favorites, book]);
    }
  };

  // 🗑️ Clear all favorites
  const clearFavorites = () => {
    setFavorites([]);
    localStorage.removeItem("favorites");
  };

  // ⏭ Pagination handler
  const handlePageChange = (page) => {
    setCurrentPage(page);
    handleSearch(searchQuery, page);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-indigo-700 mb-6">
          📚 Book Finder
        </h1>

        <SearchBar onSearch={handleSearch} />

        {error && (
          <p className="text-center text-red-600 font-medium mt-4">{error}</p>
        )}

        {loading ? (
          <p className="text-center mt-6 text-gray-700">Loading...</p>
        ) : (
          <>
            <BookList
              books={books}
              favorites={favorites}
              onFavorite={handleFavorite}
            />

            {books.length > 0 && (
              <div className="mt-6 flex justify-center">
                <Pagination
                  currentPage={currentPage}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </>
        )}

        {favorites.length > 0 && (
          <div className="mt-10">
            <Favorites
              favorites={favorites}
              onFavorite={handleFavorite}
              onClear={clearFavorites}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;