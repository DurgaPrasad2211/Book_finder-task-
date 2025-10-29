import React from "react";
import { getCoverUrl } from "../utils/coverUrl";

function BookList({ books, favorites, onFavorite }) {
  if (!books || books.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
      {books.map((book, index) => {
        const isFavorite = favorites.some((fav) => fav.key === book.key);
        return (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-4 flex flex-col justify-between hover:shadow-lg transition"
          >
            <div>
              <img
                src={getCoverUrl(book.cover_i)}
                alt={book.title}
                className="w-full h-56 object-cover rounded-md mb-3"
                onError={(e) =>
                  (e.target.src =
                    "https://via.placeholder.com/150x200?text=No+Cover")
                }
              />

              <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 mb-1">
                {book.title}
              </h3>

              <p className="text-sm text-gray-600 mb-2">
                {book.author_name
                  ? book.author_name.join(", ")
                  : "Unknown Author"}
              </p>
            </div>

            <button
              onClick={() => onFavorite(book)}
              className={`mt-4 py-2 px-3 rounded-lg text-sm font-medium transition ${
                isFavorite
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              {isFavorite ? "💔 Remove Favorite" : "❤️ Add Favorite"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default BookList;