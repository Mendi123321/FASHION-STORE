import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { useCart } from '../contexts/CartContext';
import './Products.css';

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { addToCart } = useCart();

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam && categoryParam !== 'all') {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const API_URL =
        process.env.REACT_APP_API_URL || 'http://localhost:5000';

      const response = await axios.get(`${API_URL}/products`);

      setProducts(response.data);
    } catch (error) {
      setError(
        'Failed to load products. Please make sure the backend is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    'all',
    ...new Set(products.map((p) => p.category))
  ];

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);

    if (category === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const handleAddToCart = (product, quantity, size, color) => {
    addToCart(product, quantity, size, color);
    alert(`Added ${product.name} (${size}, ${color}) to bag!`);
  };

  if (loading) {
    return (
      <main>
        <div className="loading">
          <div className="spinner" />
          <p>Loading products...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <div className="error">
          <p>{error}</p>
          <button onClick={fetchProducts} className="retryBtn">
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="productsContainer">
        <h1 className="productsTitle">
          {selectedCategory === 'all'
            ? 'SHOP ALL'
            : `${selectedCategory.toUpperCase()} COLLECTION`}
        </h1>

        {/* FILTER */}
        <div className="filterBar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`filterBtn ${
                selectedCategory === cat ? 'activeFilter' : ''
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* PRODUCTS */}
        <div className="productsGrid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredProducts.length === 0 && (
          <div className="noResults">
            <p>No products found in this category.</p>
            <button
              onClick={() => handleCategoryChange('all')}
              className="retryBtn"
            >
              View All Products
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default Products;