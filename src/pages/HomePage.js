import React from 'react';
import Intro from '../components/Intro';
import Winter from '../components/Winter';
import SpecialOffers from '../components/SpecialOffers';
import BestSelling from '../components/BestSelling';

function HomePage() {
  return (
    <>
      <Intro />
      <BestSelling />
      <Winter />
      <SpecialOffers />
    </>
  );
}

export default HomePage;
