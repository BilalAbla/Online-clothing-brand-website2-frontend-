import React from 'react';
import '../styles/Intro.css';

function Intro() {
  return (
    <section
      className="intro"
      style={{
        backgroundImage: "url('/pink-nature-bg.png')"
      }}
    >
      <div className="intro-overlay">
        <div className="intro-content">

          <div className="quote">
            <p>Where <strong>modesty</strong> meets <strong>fashion</strong>.</p>
            <p><strong>Redefine beauty</strong> with our special collection,</p>
            <p><em>crafted for every Muslima.</em></p>
          </div>

          <div className="product">
            <img src="/product5.png" alt="Pink dress" />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Intro;
