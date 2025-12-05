import React from 'react';

const Header = ({ filter, setFilter, favoritesCount, totalProducts }) => {
  return (
    <header className="sticky top-0 z-10 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4">
        {/* Title and Logo */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-shopify-green rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900">
              Product Favorites
            </h1>
          </div>

          {/* Favorites Counter */}
          <div className="flex items-center space-x-2 bg-red-50 px-3 py-2 rounded-full">
            <svg
              className="w-5 h-5 text-red-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className="text-sm font-semibold text-red-900">
              {favoritesCount}
            </span>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
              filter === 'all'
                ? 'bg-shopify-green text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="flex items-center justify-center space-x-2">
              <span>All Products</span>
              <span className="text-xs opacity-75">({totalProducts})</span>
            </span>
          </button>
          <button
            onClick={() => setFilter('favorites')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
              filter === 'favorites'
                ? 'bg-red-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="flex items-center justify-center space-x-2">
              <span>Favorites</span>
              <span className="text-xs opacity-75">({favoritesCount})</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
