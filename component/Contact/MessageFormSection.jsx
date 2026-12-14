
import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const socialLinks = [
  {
    id: 1,
    name: 'Facebook',
    subtitle: 'Quam.',
    icon: <FaFacebook size={22} className="text-danger" />,
  },
  {
    id: 2,
    name: 'Instagram',
    subtitle: 'Sed ipsum ac.',
    icon: <FaInstagram size={22} className="text-danger" />,
  },
  {
    id: 3,
    name: 'Twitter',
    subtitle: 'Convallis felis.',
    icon: <FaTwitter size={22} className="text-danger" />,
  },
];

const MessageFormSection = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submit hone par yahan logic likhein
  };

  return (
    <Container className="py-5">
      <Row className="align-items-start">
        {/* Left Column: Heading & Social Info */}
        <Col md={5} className="text-start mb-4 mb-md-0">
          <h1 className="fw-bold">
            Send us a<br /> message
          </h1>
          <p className="text-muted mb-4">
            Fill out the form and our team will get back <br />
            to you as quickly as we can.
          </p>

          {socialLinks.map((item) => (
            <div key={item.id} className="d-flex align-items-center mb-3">
              {/* Icon Box */}
              <div
                className="me-3 rounded bg-light d-flex align-items-center justify-content-center"
                style={{ width: '45px', height: '45px' }}
              >
                {item.icon}
              </div>

              <div>
                <h5 className="mb-0 fw-bold">{item.name}</h5>
                <p className="mb-0 text-muted">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </Col>

        {/* Right Column: Contact Form */}
        <Col md={7}>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6} className="mb-3">
                <Form.Group controlId="formName">
                  <Form.Label className="fw-bold">Your name</Form.Label>
                  <Form.Control type="text" placeholder="Abc" />
                </Form.Group>
              </Col>

              <Col md={6} className="mb-3">
                <Form.Group controlId="formEmail1">
                  <Form.Label className="fw-bold">Email address</Form.Label>
                  <Form.Control type="email" placeholder="Abc@def.com" />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6} className="mb-3">
                <Form.Group controlId="formEmail2">
                  <Form.Label className="fw-bold">Email address</Form.Label>
                  <Form.Control type="email" placeholder="Abc@def.com" />
                </Form.Group>
              </Col>

              <Col md={6} className="mb-3">
                <Form.Group controlId="formSubject">
                  <Form.Label className="fw-bold">Subject</Form.Label>
                  <Form.Control type="text" placeholder="This is an optional" />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-4" controlId="formMessage">
              <Form.Label className="fw-bold">Message</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Hi! i’d like to ask about"
              />
            </Form.Group>

            <Button variant="danger" type="submit" className="px-4 py-2">
              Send Message
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default MessageFormSection;
