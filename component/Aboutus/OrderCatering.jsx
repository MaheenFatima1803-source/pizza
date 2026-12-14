import React from 'react';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';

const OrderCatering = () => {
  return (
    <section className="bg-black text-white py-5 position-relative overflow-hidden">
      <Container fluid className="px-0">
        <Row className="align-items-center g-0">
          <Col md={3} className="text-start">
            <Image src="/public/Mask Group (4).png" fluid/>
          </Col>
          <Col md={6} className="text-center px-4 my-4 my-md-0">
            <h1 className="display-4 fw-bold">
              Order <span style={{ color: 'red' }}>Catering</span>
            </h1>
            <p className="lead my-3">
              Fill out this easy peasy form below and one of our catering experts will be in{' '}
              <br className="d-none d-md-inline" /> touch to assist you
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
              <Button variant="danger" size="lg" className="px-4">
                Shop Now
              </Button>
            </div>
          </Col>
          <Col md={3} className="text-end">
            <Image src="/public/Group 28.png" fluid />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default OrderCatering;
