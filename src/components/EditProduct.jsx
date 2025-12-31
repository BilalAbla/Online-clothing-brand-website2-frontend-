import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import '../styles/ProductForm.css';

function EditProduct() {
  const { id } = useParams();
  const [form, setForm] = useState({
    name: "",
    category: "khimar",
    price: "",
    color: "",
    file: null
  });
  const navigate = useNavigate();

  useEffect(() => {
    async function loadProduct() {
      try {
        const res = await axios.get(`http://localhost:5000/product/${id}`);
        setForm({
          name: res.data.name,
          category: res.data.category,
          price: res.data.price,
          color: res.data.color,
          file: null
        });
      } catch (err) {
        console.error(err);
        alert("Error loading product");
      }
    }
    loadProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm(prev => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("name", form.name);
      data.append("category", form.category);
      data.append("price", form.price);
      data.append("color", form.color);
      if (form.file) data.append("file", form.file);

      await axios.post(`http://localhost:5000/product/update/${id}`, data);
      alert("Product updated successfully");
      navigate("/shop");
    } catch (err) {
      console.error(err);
      alert("Error updating product");
    }
  };

  return (
    <div className="product-form-container">
      <h1>Edit Product</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        
        {/* Category dropdown */}
        <select name="category" value={form.category} onChange={handleChange} required>
          <option value="khimar">Khimar</option>
          <option value="dress">Dress</option>
          <option value="niqab">Niqab</option>
          <option value="burkini">Burkini</option>
          <option value="special">Special</option>
        </select>

        <input type="text" name="price" placeholder="Price" value={form.price} onChange={handleChange} required />
        <input type="text" name="color" placeholder="Color" value={form.color} onChange={handleChange} required />
        <input type="file" name="file" onChange={handleChange} />
        <button type="submit">Update Product</button>
      </form>
    </div>
  );
}

export default EditProduct;
