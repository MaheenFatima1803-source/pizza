import React from 'react';
import { Container } from 'react-bootstrap';

const PrivacyBanner = () => {
  return (
    <section className="privacy-banner d-flex align-items-center justify-content-center text-center py-5">
      <Container>
        <h1 className="fw-bold display-4">Privacy Policy</h1>
        <p className="lead mb-0">
          Questions? Comments? Want to schedule a demo? We’d love to chat!
        </p>
      </Container>
    </section>
  );
};

export default PrivacyBanner;
