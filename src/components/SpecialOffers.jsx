import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/SpecialOffers.css';

const images = [
  '/products/Offers/2layersBlue.png',
  '/products/Offers/2layersGreen.png',
  '/products/Offers/Sakurablue.png',
  '/products/Offers/Sakurapink.png',
  '/products/Offers/SummerBrown.png'
];

function SpecialOffers() {
  return (
    <section className="special-offers">
      {/* Moving conveyor */}
      <div className="conveyor">
        <div className="track">
          {/* duplicate images for seamless loop */}
          {[...images, ...images].map((img, i) => (
            <div
              key={i}
              className="box"
              style={{ backgroundImage: `url(${img})` }}
            />
          ))}
        </div>
      </div>

      {/* Center content */}
      <div className="overlay">
        <p>CHECK OUR SPECIAL OFFERS</p>
        <Link to="/shop" className="shop-btn">
          SHOP NOW
        </Link>
      </div>
    </section>
  );
}

export default SpecialOffers;
