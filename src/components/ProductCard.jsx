import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ProductCard.css";

function ProductCard({ product, onDelete, showActions = false }) {
  const navigate = useNavigate();

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={product.img} alt={product.name} />
      </div>

      <div className="product-info">
        <p className="product-name">{product.name}</p>
        <p className="product-price">{product.price}</p>
        <p className="product-color">{product.color}</p>
      </div>

      {showActions && (
        <div className="product-actions">
          <button
            className="edit-btn"
            onClick={() => navigate(`/edit-product/${product.id}`)}
          >
            Edit Item
          </button>
          <button
            className="delete-btn"
            onClick={() => onDelete(product.id)}
          >
            Delete Item
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductCard;
