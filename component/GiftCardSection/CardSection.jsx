import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const CardSection = () => {
  const pizzaData = [
    {
      id: 2,
      img: '/Group 17.png',
      title: "Deen's Philly Pie Pizza",
      description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit Ipsum sapien sem quis',
    },
    {
      id: 3,
      img: '/Group 18.png',
      title: 'Cheese Pizza 10 small',
      description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit Ipsum sapien sem quis',
    },
    {
      id: 4,
      img: '/Group 16.png',
      title: 'Chicken Alfredo Pizza',
      description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit Id faucibus tristique quam',
    },
    {
      id: 5,
      img: '/Group 17.png',
      title: "Deen's Philly Pie Pizza",
      description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit Ipsum sapien sem quis',
    },
    {
      id: 6,
      img: '/Group 18.png',
      title: 'Cheese Pizza 10 small',
      description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit Ipsum sapien sem quis',
    },
    {
      id: 7,
      img: '/Group 16.png',
      title: 'Chicken Alfredo Pizza',
      description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit Id faucibus tristique quam',
    },
    {
      id: 8,
      img: '/Group 17.png',
      title: "Deen's Philly Pie Pizza",
      description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit Ipsum sapien sem quis',
    },
    {
      id: 9,
      img: '/Group 18.png',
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
                <Card.Img  variant="top"src={pizza.img}
                  className="card-img-custom img-fluid" />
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

export default CardSection;
