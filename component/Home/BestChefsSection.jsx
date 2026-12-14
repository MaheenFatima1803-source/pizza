import React from 'react';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';

const BestChefsSection = () => {
  return (
    <section className="py-5">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} md={12} className="mb-4 mb-lg-0 position-relative">
            <Image
              src="images/chef-logo-template-design_157713-292-removebg-preview 1.png"
              className="position-absolute top-50 start-0 translate-middle-y"
              style={{ maxWidth: '250px', opacity: 0.15, zIndex: 0,pointerEvents: 'none', }} />
            <div className="position-relative" style={{ zIndex: 1 }}>
              <h2 className="fw-bold mb-3">
                <span style={{ color: 'black' }}>We have</span>
                <span style={{ color: 'red' }}> world’s best chefs</span>
              </h2>

              <p className="text-muted mb-4">
                Contrary to popular belief, Lorem Ipsum is not simply <br />
                random text. It has roots in a piece of classical Latin literature <br />
                from 45 BC, making it over 2000 years old. Richard <br />
                McClintock, a Latin professor at Hampden-Sydney College in <br />
                Virginia, looked up one of the more obscure Latin words,
                <br />
                consectetur.
              </p>

              <Button variant="danger" className="px-4 py-2">
                Learn more
              </Button>
            </div>
          </Col>

          {/* Right Column: Main Chef Image */}
          <Col lg={6} md={12} className="text-center">
            <Image
              src="images/Mask Group (9).png"
              alt="World's Best Chefs"
              fluid
              style={{ maxWidth: '380px' }}
            />
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default BestChefsSection;
