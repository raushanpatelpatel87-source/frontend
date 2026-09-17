import React, { useEffect, useState, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { apiService } from "../../services/apiService";
import { CartContext } from "../../context/CartContext";
import { getImageSrc } from "../../utils/imageUtils";
import "./ProductDetail.css";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiService.getProductById(id);
      setProduct(data);
    } catch (err) {
      console.error("Failed to load product details:", err);
      setError("Product not found or failed to load");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 3000);
  };

  if (loading) {
    return (
      <div className="product-detail-container">
        <div className="loading-spinner">Loading product details...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-container">
        <div className="error-card">
          <h2>Product Not Found</h2>
          <p>{error || "The requested product does not exist."}</p>
          <Link to="/" className="back-btn">
            ← Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <button onClick={() => navigate(-1)} className="back-link-btn">
        ← Back
      </button>

      <div className="product-detail-card">
        <div className="product-detail-image-section">
          <img
            src={getImageSrc(product.image)}
            alt={product.name}
            className="detail-image"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/400?text=Product+Image";
            }}
          />
        </div>

        <div className="product-detail-info-section">
          <h1 className="detail-title">{product.name}</h1>
          <div className="detail-price">₹{product.price}</div>

          {product.description && (
            <p className="detail-description">{product.description}</p>
          )}

          <div className="quantity-selector">
            <label htmlFor="qty-select">Quantity:</label>
            <div className="qty-controls">
              <button
                type="button"
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                className="qty-btn"
              >
                -
              </button>
              <span className="qty-val">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(prev => prev + 1)}
                className="qty-btn"
              >
                +
              </button>
            </div>
          </div>

          <div className="action-buttons">
            <button
              type="button"
              onClick={handleAddToCart}
              className="add-cart-main-btn"
            >
              🛍️ Add to Cart
            </button>
            <button
              type="button"
              onClick={() => {
                handleAddToCart();
                navigate("/cart");
              }}
              className="buy-now-btn"
            >
              ⚡ Buy Now
            </button>
          </div>

          {addedMessage && (
            <div className="added-toast">
              ✓ Added {quantity} {product.name} to your cart!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
