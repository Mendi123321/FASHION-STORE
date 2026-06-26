import React from 'react';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import './CartSidebar.css';

function CartSidebar() {
  const {
    cartItems,
    cartTotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const navigate = useNavigate();

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  if (!isCartOpen) return null;

  return (
    <div className="cart-overlay" onClick={closeCart}>
      <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>

        <div className="cart-header">
          <h3>SHOPPING BAG ({cartItems.length})</h3>
          <button className="cart-closeBtn" onClick={closeCart}>✕</button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <p>Your bag is empty</p>
            <button className="cart-shopBtn" onClick={closeCart}>
              CONTINUE SHOPPING
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map(item => (
                <div
                  key={`${item.id}-${item.size}-${item.color}`}
                  className="cart-item"
                >
                  <div className="cart-itemDetails">

                    <img
                      src={item.image}
                      className="cart-image"
                      alt={item.name}
                    />

                    <div className="cart-itemInfo">
                      <h4>{item.name}</h4>
                      <p className="cart-itemMeta">
                        Size: {item.size} | Color: {item.color}
                      </p>
                      <p>${item.price}</p>
                    </div>
                  </div>

                  <div className="cart-itemActions">
                    <div className="cart-quantityControl">
                      <button
                        className="cart-btn"
                        onClick={() =>
                          updateQuantity(item.id, item.size, item.color, item.quantity - 1)
                        }
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        className="cart-btn"
                        onClick={() =>
                          updateQuantity(item.id, item.size, item.color, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <div className="cart-itemTotal">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>

                    <button
                      className="cart-removeBtn"
                      onClick={() =>
                        removeFromCart(item.id, item.size, item.color)
                      }
                    >
                      X
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <strong>TOTAL</strong>
                <strong>${cartTotal.toFixed(2)}</strong>
              </div>

              <button className="cart-clearBtn" onClick={clearCart}>
                CLEAR BAG
              </button>

              <button className="cart-checkoutBtn" onClick={handleCheckout}>
                CHECKOUT →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartSidebar;