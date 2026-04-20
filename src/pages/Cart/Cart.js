import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { getImageSrc } from "../../utils/imageUtils";
import { Link } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotalPrice } =
    useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>
          <p>Add some products to your cart and they will show up here</p>
          <Link to="/" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      <div className="cart-content">
        <div className="cart-items">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item._id || item.id} className="cart-item">
                  <td className="product-cell">
                    <img
                      src={getImageSrc(item.image)}
                      alt={item.name}
                      className="item-image"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/80";
                      }}
                    />
                    <span>{item.name}</span>
                  </td>
                  <td>₹{item.price}</td>
                  <td className="quantity-cell">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item._id || item.id, item.quantity - 1)
                      }
                      className="qty-btn"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        updateQuantity(
                          item._id || item.id,
                          parseInt(e.target.value) || 1
                        )
                      }
                      className="qty-input"
                      min="1"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item._id || item.id, item.quantity + 1)
                      }
                      className="qty-btn"
                    >
                      +
                    </button>
                  </td>
                  <td>₹{item.price * item.quantity}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item._id || item.id)}
                      className="remove-btn"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="cart-summary">
          <div className="summary-card">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{getTotalPrice()}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>₹0 (Free)</span>
            </div>
            <div className="summary-row">
              <span>Tax:</span>
              <span>₹0</span>
            </div>
            <div className="summary-total">
              <span>Total:</span>
              <span>₹{getTotalPrice()}</span>
            </div>

            <button type="button" className="checkout-btn">
              Proceed to Checkout
            </button>
            <button
              type="button"
              onClick={clearCart}
              className="clear-cart-btn"
            >
              Clear Cart
            </button>
            <Link to="/" className="continue-shopping-link">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
