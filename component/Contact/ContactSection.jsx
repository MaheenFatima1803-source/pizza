
import React from 'react';
import { Container, Row, Col, Card, Image } from 'react-bootstrap';

const ContactSection = () => {
  return (
    <section
      className="contact-section py-5 position-relative overflow-hidden d-flex align-items-center"
      style={{ minHeight: '500px' }} // Section ko height di hai taake full image saaf dikhe
    >
      {/* Full Background Image */}
      <Image
        src="/background.svg"
        alt="Background"
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          objectFit: 'fill', // Poori image bina kate charon konon tak phail jayegi
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Foreground Content */}
      <Container className="position-relative" style={{ zIndex: 1 }}>
        <Row className="align-items-center justify-content-center">
          {/* Left Column */}
          <Col lg={5} className="mb-4 mb-lg-0 text-center text-lg-start">
            <h1 className="fw-bold display-4">Contact us</h1>
            <p className="lead mb-0">
              Questions? Comments? Want to <br />
              schedule a demo? We’d love to chat!
            </p>
          </Col>

          {/* Right Column */}
          <Col lg={7}>
            <Row className="g-4 justify-content-center">
              {/* Card 1: Email */}
              <Col md={6}>
                <Card className="contact-card p-4 shadow-sm h-100 border-0">
                  <Card.Body className="text-center">
                    <i className="bi bi-envelope-fill text-danger fs-3 mb-2 d-block"></i>
                    <h6 className="fw-bold">Email us</h6>
                    <p className="mb-0">Support@Tazkily</p>
                  </Card.Body>
                </Card>
              </Col>

              {/* Card 2: Phone */}
              <Col md={6}>
                <Card className="contact-card p-4 shadow-sm h-100 border-0">
                  <Card.Body className="text-center">
                    <i className="bi bi-telephone-fill text-danger fs-3 mb-2 d-block"></i>
                    <h6 className="fw-bold">Phone number</h6>
                    <p className="mb-0">(123) 431 3456</p>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ContactSection;
