import React from 'react';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';

const PizzaPromoSection = () => {
  return (
    <div style={{ backgroundColor: '#000000', color: '#ffffff', margin: 0, padding: 0 }}>
      <Container fluid className="px-0 my-5 py-5" style={{ backgroundColor: '#000000' }}>
        <Row className="g-0 align-items-center py-4">
          <Col md={6} className="mb-4 mb-md-0">
            <Image src="/public/Group 20.png" fluid style={{ width: '70%' }}/>
          </Col>
          <Col md={6} className="px-4 px-md-5">
            <h1 className="fw-bold mb-3">
              <span className="text-white">Order directly on our </span>
              <span className="text-danger">website</span>
            </h1>

            <p className="lead mb-4 text-white">
              Earn rewards points, save money, get your food <br />
              delivered faster and support local business
            </p>

            <div className="d-flex flex-wrap gap-3">
              <Button variant="danger" size="lg" className="px-4">
                Order pizza
              </Button>
              <Button  variant="outline-light" size="lg" 
                className="px-4 text-white" 
               style={{ backgroundColor: '#000000' }}>
                Watch Pizza Video
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default PizzaPromoSection;
