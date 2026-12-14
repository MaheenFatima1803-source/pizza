import React from 'react';
import CustomNavbar from '../Home/CustomNavbar';
import AboutBanner from '../Aboutus/AboutBanner';
import Footer from '../Home/Footer';
import { AccordionButton } from 'react-bootstrap';
import AboutContent from '../Aboutus/AboutContact';
import AboutVideo from '../Aboutus/AboutVideo';
import AboutChefs from '../Aboutus/AboutChefs';
import OrderCatering from '../Aboutus/OrderCatering';

const Aboutus = () => {
  return (
    <>
      <AboutBanner />
      <AboutContent />
      <AboutVideo/>
      <AboutChefs /> 
      <OrderCatering />      
    </>
  );
};

export default Aboutus;
