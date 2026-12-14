import React from 'react';
import { Container, Row, Col, Card, Image } from 'react-bootstrap';

const FeatureSection = () => {
  const featuresData = [
    {
      id: 1,
      img: '/public/Group 13.png',
      title: 'modish foods',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bibendum interdum.',
    },
    {
      id: 2,
      img: '/public/Group 14.png',
      title: 'fOOD dELIVERY',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bibendum interdum.',
    },
    {
      id: 3,
      img: '/public/Group 15.png',
      title: 'any location',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Bibendum interdum.',
    },
  ];

  return (
    <section className="position-relative py-5 overflow-hidden"
      style={{ backgroundColor: 'black' }} >
      <Container className="position-relative my-5" style={{ zIndex: 3 }}>
        <Row className="g-4 justify-content-center">
          {featuresData.map((item) => (
            <Col key={item.id} lg={4} md={6}>
              <Card className="bg-transparent border-0 h-100 align-items-center p-2" style={{ maxWidth: '540px' }} >
                <Row className="g-0 align-items-center w-100">
                  <Col xs={4} md={4} className="text-center">
                    <Image src={item.img} fluid
                      style={{ maxHeight: '70px' }}/>
                  </Col>
                  <Col xs={8} md={8}>
                    <Card.Body className="text-start p-2 text-white">
                      <h6 className="fw-bold text-uppercase mb-1">
                        {item.title}
                      </h6>
                      <Card.Text className="small mb-0 opacity-75">
                        {item.description}
                      </Card.Text>
                    </Card.Body>
                  </Col>
                </Row>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default FeatureSection;
