import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { getImageSrc } from "../../utils/imageUtils";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const productId = product._id || product.id;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${productId}`} className="product-card-link">
        <div className="product-image-container">
          <img
            src={getImageSrc(product.image)}
            alt={product.name}
            className="product-image"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/150";
            }}
          />
        </div>
        <div className="product-info">
          <h4 className="product-name">{product.name}</h4>
          <p className="product-description">{product.description}</p>
        </div>
      </Link>
      <div className="product-info-footer">
        <div className="product-footer">
          <span className="product-price">₹{product.price}</span>
          <button
            type="button"
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
