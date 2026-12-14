import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './component/Pages/Home';
import Contact from './component/Pages/Contact';
import PrivcyPolicy from './component/Pages/PrivcyPolicy';
import Aboutus from './component/Pages/Aboutus';
import GiftCardSection from './component/Pages/GiftCardSection';
import CustomNavbar from './component/Home/CustomNavbar';
import Footer from './component/Home/Footer';

function App() {
  return (
    <>
      <CustomNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivcyPolicy />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/gift-cards" element={<GiftCardSection />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
