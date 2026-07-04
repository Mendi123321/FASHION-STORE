import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
const BACKEND_URL = process.env.REACT_APP_API_URL;
  const categories = [
    { name: 'MEN', image: `${BACKEND_URL}/images/Men.jpg`, category: 'men', alt: 'Men Fashion' },
    { name: 'WOMEN', image: `${BACKEND_URL}/images/Women.jpg`, category: 'women', alt: 'Women Fashion' },
    { name: 'ACCESSORIES', image: `${BACKEND_URL}/images/Accessories.jpg`, category: 'accessories', alt: 'Accessories' },
    { name: 'ALL', image: `${BACKEND_URL}/images/Leather-Bag.jpg`, category: 'all', alt: 'All Products' }
  ];

  const featuredProducts = [
    { id: 1, name: 'Classic Denim Jacket', price: 89.99, image: `${BACKEND_URL}/images/Classic-Denim-Jacket.jpg`, alt: 'Classic Denim Jacket' },
    { id: 2, name: 'Leather Boots', price: 149.99, image: `${BACKEND_URL}/images/Leather-Boots.jpg`, alt: 'Leather Boots' },
    { id: 3, name: 'Cashmere Sweater', price: 129.99, image: `${BACKEND_URL}/images/Cashmere-Sweater.jpg`, alt: 'Cashmere Sweater' },
    { id: 4, name: 'Sunglasses', price: 49.99, image: `${BACKEND_URL}/images/Sun-Glasses.jpg`, alt: 'Sunglasses' }
  ];

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="heroContent">
          <h1 className="heroTitle">NEW SEASON ARRIVALS</h1>
          <p className="heroSubtitle">
            Discover the latest trends in fashion. Shop our new collection.
          </p>
          <Link to="/products" className="heroBtn"> 
            SHOP NOW →
           </Link>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories">
        <h2 className="sectionTitle">SHOP BY CATEGORY</h2>

        <div className="categoryGrid">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${cat.category}`}
              className="categoryCard"
            >
              <div className="categoryImageContainer">
                <img
                  src={cat.image}
                  alt={cat.alt}
                  className="categoryImage"
                />
              </div>
              <h3 className="categoryTitle">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="featured">
        <h2 className="sectionTitle">FEATURED PRODUCTS</h2>

        <div className="productGrid">
          {featuredProducts.map((product) => (
            <div key={product.id} className="productCard">
              <div className="productImageContainer">
                <img
                  src={product.image}
                  alt={product.alt}
                  className="productImage"
                />
              </div>

              <h3 className="productName">{product.name}</h3>
              <p className="productPrice">
                ${product.price.toFixed(2)}
              </p>

              <Link to="/products" className="productLink">
                VIEW
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* BANNER */}
      <section className="banner">
        <h2 className="bannerTitle">
          GET 10% OFF YOUR FIRST ORDER
        </h2>
        <p className="bannerText">
          Subscribe to our newsletter and get exclusive offers
        </p>
        <Link to="/contact" className="bannerBtn">
          SUBSCRIBE
        </Link>
      </section>
    </main>
  );
}

export default Home;