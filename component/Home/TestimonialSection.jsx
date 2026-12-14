import React from 'react';
import { Container, Row, Col, Carousel, Card, Image } from 'react-bootstrap';
const testimonialsData = [
  [
    {
      id: 1,
      name: 'Hero Alom',
      image: '/public/Group 25.png',
      isHighlighted: false,
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.',
    },
    {
      id: 2,
      name: 'Hero Alom',
      image: '/public/Group 25.png',
      isHighlighted: true,
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.',
    },
    {
      id: 3,
      name: 'Hero Alom',
      image: '/public/Group 25.png',
      isHighlighted: false,
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.',
    },
  ],
  [
    {
      id: 4,
      name: 'Customer 4',
      image: '/public/Group 25.png',
      isHighlighted: false,
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.',
    },
    {
      id: 5,
      name: 'Customer 5',
      image: '/public/Group 25.png',
      isHighlighted: true,
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.',
    },
    {
      id: 6,
      name: 'Customer 6',
      image: '/public/Group 25.png',
      isHighlighted: false,
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.',
    },
  ],
];
const TestimonialSection = () => {
  return (
    <section className="py-5 testimonial-section bg-dark">
      <Container>
        <Row className="justify-content-center text-center mb-5">
          <Col lg={7}>
            <h1 className="fw-bold text-white">
              <span style={{ color: 'red' }}>Our customer</span>{' '}
              <span style={{ color: 'white' }}>opinion</span>
            </h1>
            <p className="text-white">
              It is a long established fact that a reader will be distracted by the readable content
              <br /> of a page when looking at its layout. The point of using Lorem Ipsum. </p>
          </Col>
        </Row>

        <Carousel controls={false} indicators={true} interval={3000}>
          {testimonialsData.map((slideGroup, slideIndex) => (
            <Carousel.Item key={slideIndex} className="pb-5">
              <Row className="g-4">
                {slideGroup.map((item) => (
                  <Col md={4} key={item.id}>
                    <Card className={`testimonial-card p-4 h-100 border-0 ${
                        item.isHighlighted ? 'bg-danger text-white' : 'bg-white text-dark' }`}  >
                      <div className="d-flex align-items-center mb-3">
                        <Image src={item.image} className={`avatar-img me-3 ${
                            item.isHighlighted ? 'border border-2 border-white' : '' }`} roundedCircle
                          style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
                        <h6 className="fw-bold mb-0">{item.name}</h6>
                      </div>
                      <p className={`mb-0 ${item.isHighlighted ? 'text-white' : 'text-muted'}`}>
                        "{item.text}"
                      </p>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
  );
};

export default TestimonialSection;
