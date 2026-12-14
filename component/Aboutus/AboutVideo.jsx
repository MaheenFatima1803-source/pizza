import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

const AboutVideo = () => {
  return (
    <section className="bg-black text-white py-5">
      <Container>
        <Row className="align-items-center g-4">
          <Col md={6}>
            <div className="position-relative d-inline-block w-100">
              <Image
                src="/public/Mask Group (12).png"
                fluid
                rounded
                className="w-100"
                alt="Video Thumbnail"
              />
              <Image src="/public/Group 21 copy.png" className="position-absolute top-50 start-50 translate-middle" style={{ cursor: 'pointer' }} />
            </div>
          </Col>

          <Col md={6}>
            <h5>
              <span style={{ color: 'red' }}>Video</span>
            </h5>
            <h1 className="display-5 fw-bold mb-3">
              We Start From
              <br />
              Curiosity
            </h1>
            <p className="text-light opacity-75">
              Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarks Grove right at the coast of the Semantics
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutVideo;
