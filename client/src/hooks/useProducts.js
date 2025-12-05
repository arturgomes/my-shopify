import { useState, useEffect } from 'react';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        // For development, you can use mock data or connect to your backend
        const response = await fetch('/api/products?shop=' + (process.env.VITE_SHOPIFY_SHOP || 'demo-shop.myshopify.com'));

        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }

        const data = await response.json();
        setProducts(data.products || []);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.message);
        // Use mock data for development
        setProducts(getMockProducts());
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, loading, error };
};

// Mock products for development
const getMockProducts = () => [
  {
    id: 1,
    title: 'Classic T-Shirt',
    price: '29.99',
    images: [{ src: 'https://via.placeholder.com/400x500/4A90E2/FFFFFF?text=T-Shirt' }],
    variants: [{ price: '29.99' }],
  },
  {
    id: 2,
    title: 'Denim Jeans',
    price: '79.99',
    images: [{ src: 'https://via.placeholder.com/400x600/50E3C2/FFFFFF?text=Jeans' }],
    variants: [{ price: '79.99' }],
  },
  {
    id: 3,
    title: 'Leather Jacket',
    price: '199.99',
    images: [{ src: 'https://via.placeholder.com/400x500/F5A623/FFFFFF?text=Jacket' }],
    variants: [{ price: '199.99' }],
  },
  {
    id: 4,
    title: 'Sneakers',
    price: '89.99',
    images: [{ src: 'https://via.placeholder.com/500x400/BD10E0/FFFFFF?text=Sneakers' }],
    variants: [{ price: '89.99' }],
  },
  {
    id: 5,
    title: 'Sunglasses',
    price: '49.99',
    images: [{ src: 'https://via.placeholder.com/400x300/7ED321/FFFFFF?text=Sunglasses' }],
    variants: [{ price: '49.99' }],
  },
  {
    id: 6,
    title: 'Backpack',
    price: '69.99',
    images: [{ src: 'https://via.placeholder.com/400x600/D0021B/FFFFFF?text=Backpack' }],
    variants: [{ price: '69.99' }],
  },
  {
    id: 7,
    title: 'Wristwatch',
    price: '149.99',
    images: [{ src: 'https://via.placeholder.com/500x500/417505/FFFFFF?text=Watch' }],
    variants: [{ price: '149.99' }],
  },
  {
    id: 8,
    title: 'Baseball Cap',
    price: '24.99',
    images: [{ src: 'https://via.placeholder.com/400x400/9013FE/FFFFFF?text=Cap' }],
    variants: [{ price: '24.99' }],
  },
  {
    id: 9,
    title: 'Hoodie',
    price: '59.99',
    images: [{ src: 'https://via.placeholder.com/400x550/4A4A4A/FFFFFF?text=Hoodie' }],
    variants: [{ price: '59.99' }],
  },
  {
    id: 10,
    title: 'Running Shoes',
    price: '99.99',
    images: [{ src: 'https://via.placeholder.com/500x400/8B572A/FFFFFF?text=Running' }],
    variants: [{ price: '99.99' }],
  },
  {
    id: 11,
    title: 'Dress Shirt',
    price: '54.99',
    images: [{ src: 'https://via.placeholder.com/400x500/B8E986/000000?text=Shirt' }],
    variants: [{ price: '54.99' }],
  },
  {
    id: 12,
    title: 'Winter Scarf',
    price: '34.99',
    images: [{ src: 'https://via.placeholder.com/400x300/FF6B6B/FFFFFF?text=Scarf' }],
    variants: [{ price: '34.99' }],
  },
];
