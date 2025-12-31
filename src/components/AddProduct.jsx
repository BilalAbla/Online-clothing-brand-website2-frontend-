import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import '../styles/ProductForm.css';

function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    category: "khimar",
    price: "",
    color: "",
    file: null
  });
  const navigate = useNavigate();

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

      await axios.post("http://localhost:5000/products", data);
      alert("Product added successfully");
      navigate("/shop");
    } catch (err) {
      console.error(err);
      alert("Error adding product");
    }
  };

  return (
    <div className="product-form-container">
      <h1>Add Product</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
        
        {/* Category dropdown */}
        <select name="category" value={form.category} onChange={handleChange} required>
          <option value="khimar">Khimar</option>
          <option value="dress">Dress</option>
          <option value="niqab">Niqab</option>
          <option value="burkini">Burkini</option>
          <option value="special">Special</option>
        </select>

        <input type="text" name="price" placeholder="Price" onChange={handleChange} required />
        <input type="text" name="color" placeholder="Color" onChange={handleChange} required />
        <input type="file" name="file" onChange={handleChange} />
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;
