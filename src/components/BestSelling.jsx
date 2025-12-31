import React from "react";
import ProductCard from "../components/ProductCard";
import "../styles/BestSelling.css";

const bestSelling = [
  {
    id: 1,
    img: "/Products/khimars/Blue2layer.png",
    name: "2 layers chiffon scarf with frills",
    price: "$8",
    color: "Color: Blue"
  },
  {
    id: 6,
    img: "/Products/Dresses/Abayapink (1).png",
    name: "Plain Abaya",
    price: "$20",
    color: "Color: Pink"
  },
  {
    id: 7,
    img: "/Products/Niqabs/Blue&Black.png",
    name: "Classic Niqab",
    price: "$3",
    color: "Color: Blue & Black"
  }
];

function BestSelling() {
  return (
    <section className="best-selling">
      <h2 className="best-selling-title">Best Selling</h2>

      <div className="best-selling-grid">
        {bestSelling.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default BestSelling;
