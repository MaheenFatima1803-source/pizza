import React from 'react';
import HeroSection from '../Home/HeroSection';
import FeatureSection from '../Home/FeatureSection';
import PizzaCardSection from '../Home/PizzaCardSection';
import PizzaPromoSection from '../Home/PizzaPromoSection';
import OurServiceSection from '../Home/OurServiceSection';
import ChefSection from '../Home/ChefSection';
import TestimonialSection from '../Home/TestimonialSection';

const Home = () => {
  return (
    <>
      <HeroSection />
      <FeatureSection></FeatureSection>
      <PizzaCardSection></PizzaCardSection>
      <PizzaPromoSection></PizzaPromoSection>
      <OurServiceSection></OurServiceSection>
      <ChefSection></ChefSection>
      <TestimonialSection></TestimonialSection>
    </>
  );
};

export default Home;
