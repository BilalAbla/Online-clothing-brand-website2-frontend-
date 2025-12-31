import React, { useState, useEffect } from "react";
import AboutMessage from "../components/AboutMessage";
import "../styles/AboutUs.css";

// Images from public folder
const images = [
  "/products/Burkinis/BB.png",
  "/products/Burkinis/BP.png",
  "/products/Burkinis/BBP.png",
  "/products/Offers/Sakurapink.png",
  "/products/Offers/SakuraOlive.png",
  "/products/Offers/Summerblue.png",
  "/products/Shirts/MkimonoCrimson.png"
];

export default function AboutUs() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="about-page">
      <div className="about-slideshow">
        {images.map((img, index) => (
          <div
            key={index}
            className={`slide ${index === currentIndex ? "visible" : ""}`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
      </div>
      <div className="about-message-wrapper">
        <AboutMessage />
      </div>
    </section>
  );
}
