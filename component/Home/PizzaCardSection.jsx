import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const PizzaCardSection = () => {
  const pizzaData = [
    {
      id: 1,
      img: '/public/Group 16.png',
      alt: 'Chicken Alfredo Pizza',
      title: 'Chicken Alfredo Pizza',
      description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit Id faucibus tristique quam',
    },
    {
      id: 2,
      img: '/public/Group 17.png',
      alt: "Deen's Philly Pie Pizza",
      title: "Deen's Philly Pie Pizza",
      description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit Ipsum sapien sem quis',
    },
    {
      id: 3,
      img: '/public/Group 18.png',
      alt: 'Cheese Pizza 10 small',
      title: 'Cheese Pizza 10 small',
      description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit Ipsum sapien sem quis',
    },
  ];

  return (
    <section className="bg-light py-5">
      <Container>
        <Row className="g-4 justify-content-center">
          {pizzaData.map((pizza) => (
            <Col key={pizza.id} lg={3} md={4} sm={6}>
              <Card className="h-100 custom-card p-3">
                <Card.Img
                  variant="top"
                  src={pizza.img}
                  className="card-img-custom img-fluid"
                  alt={pizza.alt}
                />
                <Card.Body className="text-center d-flex flex-column justify-content-between">
                  <div>
                    <Card.Title as="h6" className="fw-bold mt-3">
                      {pizza.title}
                    </Card.Title>
                    <Card.Text className="text-muted small">
                      {pizza.description}
                    </Card.Text>
                  </div>
                  <Button type="button" className="btn-custom mt-3">
                    Order now
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default PizzaCardSection;
