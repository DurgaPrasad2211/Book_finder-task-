import React from "react";
import { getCoverUrl } from "../utils/coverUrl.js";

function Favorites({ favorites, onFavorite }) {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-center text-indigo-700 mb-4">
        ❤️ Favorite Books
      </h2>

      {favorites.length === 0 ? (
        <p className="text-center text-gray-600">
          No favorites yet. Add some from the list!
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {favorites.map((book, index) => (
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
                  {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
                </p>
              </div>

              <button
                onClick={() => onFavorite(book)}
                className="mt-4 py-2 px-3 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition"
              >
                ❌ Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;