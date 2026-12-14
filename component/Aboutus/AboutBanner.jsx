import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const AboutBanner = () => {
  return (
    <section
      className="d-flex justify-content-center align-items-center text-center text-white"
      style={{
        backgroundImage: "url('/public/Group 26.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '500px',
      }}
    >
      <Container>
        <h1 className="display-4 fw-bold">About Us</h1>
        <p className="lead mb-4">
          You party, we&apos;ll cook. Enjoy toasty spreads serving 6 or more. We deliver, too!
        </p>
        <Button as={Link} to="/contact" variant="danger" size="lg">
          contact us &gt;
        </Button>
      </Container>
    </section>
  );
};

export default AboutBanner;
