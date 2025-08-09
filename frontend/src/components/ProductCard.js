import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      onDelete(product._id);
    }
  };

  return (
    <div className="product-card">
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-price">${product.price.toFixed(2)}</div>
      </div>
      <div className="product-actions">
        <button 
          className="btn btn-danger" 
          onClick={handleDelete}
          title="Delete product"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
