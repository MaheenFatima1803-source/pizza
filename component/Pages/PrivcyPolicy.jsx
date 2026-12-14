import React from 'react';
import CustomNavbar from '../Home/CustomNavbar';
import PrivacyBanner from '../PrivcyPolicy/PrivacyBanner';
import TermsSection from '../PrivcyPolicy/TermsSection';
import Footer from '../Home/Footer';

const PrivcyPolicy = () => {
  return (
    <>
      <PrivacyBanner></PrivacyBanner>
      <TermsSection></TermsSection>
    </>
  );
};

export default PrivcyPolicy;
