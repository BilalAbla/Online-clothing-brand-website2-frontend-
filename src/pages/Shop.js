import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import "../styles/Shop.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Shop() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  // Load products from backend
  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await axios.get(`http://localhost:5000/products?category=${filter}`);
        const productsWithFullImg = res.data.map(p => ({
          ...p,
          img: p.image_url ? `http://localhost:5000${p.image_url}` : ""
        }));
        setProducts(productsWithFullImg);
      } catch (err) {
        console.error(err);
        alert("Error loading products");
      }
    }
    loadProducts();
  }, [filter]);

  // Delete product
  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:5000/product-delete/${id}`);
      setProducts(prev => prev.filter(p => p.id !== id));
      alert("Product deleted successfully");
    } catch (err) {
      console.error(err);
      alert("Error deleting product");
    }
  };

  return (
    <section className="shop-section">
     

      {/* Filter Buttons */}
      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("khimar")}>Khimars</button>
        <button onClick={() => setFilter("dress")}>Dresses</button>
        <button onClick={() => setFilter("niqab")}>Niqabs</button>
        <button onClick={() => setFilter("burkini")}>Burkinis</button>
        <button onClick={() => setFilter("special")}>Special Offers</button>
      </div>

      {/* Add Product Button */}
      <div className="add-item-container">
        <button className="add-item-btn" onClick={() => navigate("/add-product")}>
          Add Product
        </button>
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            showActions
            onDelete={deleteProduct}
          />
        ))}
      </div>
    </section>
  );
}

export default Shop;
