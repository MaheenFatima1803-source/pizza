import React from 'react';
import { Container, Row, Col, Button, Card, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function HeroSection() {
  return (
    <Container as="section" className="py-5">
      <Row className="align-items-center">
        <Col lg={6} className="mb-5 mb-lg-0">
          <div className="d-flex align-items-center mb-3">
            <Image src="/public/Group 2.png" className="me-2"
              style={{ height: '24px', width: 'auto' }} />
            <p className="m-0 fw-bold text-muted text-uppercase small">
              The best pizza Delivering house
            </p>
          </div>

          <h1 className="display-4 fw-bold mb-4">
            <span className="text-danger">“Best</span>{' '}
            <span className="text-dark">
              Pizza in TX”
              <br /> Delivering Your <br /> Food.
            </span>{' '}
            <Image src="/public/Group 4.png" />
          </h1>
          <p className="text-secondary lead mb-4" style={{ maxWidth: '500px' }}>
            Order takeout &amp; delivery from our site to save money and support local business. Get the best price, fastest service, and free food via rewards points.
          </p>

          <div className="d-flex align-items-center gap-3 mb-3">
            <Button as={Link} to="/shop" variant="danger" size="lg"
              className="py-3 px-5 fs-4 rounded-0 shadow-sm fw-bold" >
              Order Now &gt;
            </Button>

            <Button variant="link"
              className="text-dark fw-bold text-decoration-none d-flex align-items-center gap-2 p-0" >
              <Image src="/public/Group 5.svg"
                style={{ width: '24px', height: '24px' }} />
              Watch Video
            </Button>
          </div>

          <Image src="/public/Group  6.png" />
        </Col>
        <Col lg={6} className="text-center">
          <Image src="/public/Group 8.png" />
          <Image src="/public/Group 9.png" style={{ width: '50px' }} />

          <Card className="shadow border-0 p-2 d-flex flex-row align-items-center gap-3 mx-auto my-2"
           style={{ width: '220px', borderRadius: '15px', background: 'rgba(255, 255, 255, 0.95)', }} >
            <Image src="/public/Group 10.png" rounded
              style={{ width: '60px', height: '60px', objectFit: 'cover' }}/>
            <div className="text-start">
              <p className="fw-bold m-0 small text-uppercase">HOT CHICKEN BREAST</p>
              <p className="text-danger fw-bold m-0">$4.50</p>
            </div>
          </Card>

          <Image src="/public/Group 7.png" fluid className="w-100 mb-4"/>
          <Image src="/public/Group 12.png" />
          <div className="d-flex flex-wrap justify-content-center gap-3 mt-2">
            <Card
              className="shadow border-0 p-2 d-flex flex-row align-items-center gap-3"
              style={{ width: '220px', borderRadius: '15px',
                background: 'rgba(255, 255, 255, 0.95)', }} >
              <Image src="/public/Group 11.png" rounded
                style={{ width: '60px', height: '60px', objectFit: 'cover' }} />
              <div className="text-start">
                <p className="fw-bold m-0 small text-uppercase">CHICKEN Burger</p>
                <p className="text-danger fw-bold m-0">$11.10</p>
              </div>
            </Card>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default HeroSection;
