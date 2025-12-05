import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import { useProducts } from './hooks/useProducts';
import { useFavorites } from './hooks/useFavorites';
import './index.css';

function App() {
  const { products, loading, error } = useProducts();
  const favorites = useFavorites();
  const [filter, setFilter] = useState('all');

  // Filter products based on the selected filter
  const filteredProducts = useMemo(() => {
    if (filter === 'favorites') {
      return products.filter((product) => favorites.isFavorite(product.id));
    }
    return products;
  }, [products, favorites.favorites, filter]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        filter={filter}
        setFilter={setFilter}
        favoritesCount={favorites.favorites.length}
        totalProducts={products.length}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-shopify-green mb-4"></div>
            <p className="text-gray-600 font-medium">Loading products...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="text-red-500 mb-4">
              <svg
                className="w-16 h-16"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="text-gray-700 font-medium mb-2">Unable to load products</p>
            <p className="text-gray-500 text-sm">
              Using demo products for now. Error: {error}
            </p>
          </div>
        ) : null}

        {!loading && (
          <>
            {filter === 'favorites' && filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="text-gray-300 mb-4">
                  <svg
                    className="w-24 h-24"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <p className="text-gray-500 text-lg font-medium mb-2">
                  No favorites yet
                </p>
                <p className="text-gray-400 text-sm">
                  Tap the heart icon on products to add them to your favorites
                </p>
                <button
                  onClick={() => setFilter('all')}
                  className="mt-6 px-6 py-2 bg-shopify-green text-white rounded-lg font-medium hover:bg-shopify-green-dark transition-colors"
                >
                  Browse Products
                </button>
              </div>
            ) : (
              <ProductGrid
                products={filteredProducts}
                favorites={favorites}
                onToggleFavorite={favorites.toggleFavorite}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      {!loading && products.length > 0 && (
        <footer className="max-w-7xl mx-auto px-4 py-8 mt-12 border-t border-gray-200">
          <div className="text-center text-gray-500 text-sm">
            <p>
              Showing {filteredProducts.length} of {products.length} products
            </p>
            {favorites.favorites.length > 0 && (
              <button
                onClick={favorites.clearFavorites}
                className="mt-4 text-red-500 hover:text-red-700 font-medium transition-colors"
              >
                Clear All Favorites
              </button>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;
