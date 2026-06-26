// src/components/ProductCard.js
import React, { useState } from 'react';

function ProductCard({ product, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [showOptions, setShowOptions] = useState(false);
  // Removed unused imgError state

  // const handleAddToCart = () => {
  //   if (product.sizes && product.sizes.length > 0 && !selectedSize) {
  //     alert('Please select a size');
  //     return;
  //   }
  //   if (product.colors && product.colors.length > 0 && !selectedColor) {
  //     alert('Please select a color');
  //     return;
  //   }
  //   onAddToCart(product, quantity, selectedSize, selectedColor);
  //   setShowOptions(false);
  //   setQuantity(1);
  // };
const handleAddToCart = () => {
  if (product.sizes && product.sizes.length > 0 && !selectedSize) {
    alert('Please select a size');
    return;
  }

  if (product.colors && product.colors.length > 0 && !selectedColor) {
    alert('Please select a color');
    return;
  }

  const fixedProduct = {
    ...product,
    imageFilename: product.imageFilename
  };

  console.log("FINAL PRODUCT SENT TO CART:", fixedProduct);

  onAddToCart(fixedProduct, quantity, selectedSize, selectedColor);

  setShowOptions(false);
  setQuantity(1);
};
















  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  // Construct image URL properly
  const getImageUrl = () => {
    // If product already has an image URL, use it
    if (product.image) {
      return product.image;
    }
    // If product has imageFilename, construct URL
    if (product.imageFilename) {
      return `http://localhost:5000/images/${product.imageFilename}`;
    }
    // Fallback
    return 'http://localhost:5000/images/placeholder.jpg';
  };

  return (
    <div style={styles.card} className="product-card">
      <div style={styles.imageContainer}>
        <img 
          src={getImageUrl()}
          alt={product.name}
          style={styles.image}
          onError={(e) => {
            console.log(`Failed to load: ${getImageUrl()}`);
            e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"%3E%3Crect width="300" height="300" fill="%23f0f0f0"/%3E%3Ctext x="50%25" y="50%25" font-size="16" text-anchor="middle" fill="%23999"%3ENo Image%3C/text%3E%3C/svg%3E';
          }}
        />
        
        {/* Quick view button */}
        <button 
          style={styles.quickView}
          onClick={() => setShowOptions(!showOptions)}
        >
          {showOptions ? '−' : '+'} Quick Shop
        </button>
      </div>

      <div style={styles.info}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.description}>{product.description}</p>
        <p style={styles.price}>{formatPrice(product.price)}</p>
        
        {/* Size options */}
        {product.sizes && product.sizes.length > 0 && product.sizes[0] !== 'One Size' && (
          <div style={styles.options}>
            <label style={styles.label}>Size:</label>
            <select 
              value={selectedSize} 
              onChange={(e) => setSelectedSize(e.target.value)}
              style={styles.select}
            >
              {product.sizes.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>
        )}
        
        {/* Color options */}
        {product.colors && product.colors.length > 0 && (
          <div style={styles.options}>
            <label style={styles.label}>Color:</label>
            <div style={styles.colorOptions}>
              {product.colors.map(color => (
                <button
                  key={color}
                  style={{
                    ...styles.colorBtn,
                    backgroundColor: color.toLowerCase(),
                    border: selectedColor === color ? '2px solid #000' : '1px solid #ddd',
                    transform: selectedColor === color ? 'scale(1.1)' : 'scale(1)'
                  }}
                  onClick={() => setSelectedColor(color)}
                  title={color}
                >
                  {selectedColor === color && '✓'}
                </button>
              ))}
            </div>
          </div>
        )}
        
        {/* Quantity selector */}
        {showOptions && (
          <div style={styles.quantitySection}>
            <label style={styles.label}>Quantity:</label>
            <div style={styles.quantityControls}>
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={styles.qtyBtn}
              >
                -
              </button>
              <span style={styles.quantity}>{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                style={styles.qtyBtn}
              >
                +
              </button>
            </div>
          </div>
        )}
        
        {/* Add to cart button */}
        <button 
          style={styles.addToCartBtn}
          onClick={handleAddToCart}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#333'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#000'}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid #eee',
    borderRadius: '8px',
    overflow: 'hidden',
    transition: 'transform 0.3s, box-shadow 0.3s',
    backgroundColor: 'white',
    cursor: 'pointer'
  },
  imageContainer: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#f5f5f5',
    height: '300px'
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s'
  },
  quickView: {
    position: 'absolute',
    bottom: '10px',
    left: '50%',
    transform: 'translateX(-50%)',
    padding: '8px 16px',
    backgroundColor: 'rgba(0,0,0,0.8)',
    color: 'white',
    border: 'none',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '0.8rem',
    transition: 'opacity 0.3s',
    opacity: 0
  },
  info: {
    padding: '15px'
  },
  name: {
    margin: '0 0 5px 0',
    fontSize: '1rem',
    fontWeight: '600'
  },
  description: {
    fontSize: '0.8rem',
    color: '#666',
    margin: '0 0 10px 0',
    lineHeight: '1.4'
  },
  price: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#000',
    margin: '10px 0'
  },
  options: {
    marginBottom: '10px'
  },
  label: {
    fontSize: '0.8rem',
    fontWeight: '500',
    display: 'block',
    marginBottom: '5px'
  },
  select: {
    width: '100%',
    padding: '6px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '0.8rem'
  },
  colorOptions: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  },
  colorBtn: {
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    border: '1px solid #ddd',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: '12px'
  },
  quantitySection: {
    marginBottom: '15px'
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  qtyBtn: {
    width: '30px',
    height: '30px',
    border: '1px solid #ddd',
    backgroundColor: 'white',
    cursor: 'pointer',
    fontSize: '1.2rem',
    borderRadius: '4px'
  },
  quantity: {
    fontSize: '1rem',
    minWidth: '30px',
    textAlign: 'center'
  },
  addToCartBtn: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#000',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '500',
    transition: 'background-color 0.3s',
    marginTop: '10px'
  }
};

// Add hover effects
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  .product-card:hover .quick-view {
    opacity: 1;
  }
  
  .product-card:hover img {
    transform: scale(1.05);
  }
`;
document.head.appendChild(styleSheet);

export default ProductCard;