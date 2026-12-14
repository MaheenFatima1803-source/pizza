import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { Container, Row, Col, Form, Button, Image } from 'react-bootstrap';
const Footer = () => {
  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
  };
  return (
    <div className="mt-5 pt-3">
      {/* Newsletter Section */}
      <Container className="position-relative" style={{ zIndex: 2, marginBottom: '-75px' }} >
        <div className="bg-danger text-white py-5 px-4 px-md-5 rounded shadow-lg">
          <Row className="align-items-center gy-3">
            <Col lg={5} className="text-center text-lg-start">
              <h1 className="h3 mb-0">Subscribe to newsletter</h1>
            </Col>
            <Col lg={7}>
              <Form onSubmit={handleSubscribe} className="d-flex flex-column flex-sm-row gap-2" >
                <Form.Control type="email" size="lg" placeholder="Enter your email" required />
                <Button type="submit" variant="dark" size="lg" className="px-4">
                  Subscribe
                </Button>
              </Form>
            </Col>
          </Row>
        </div>
      </Container>
      <footer className="bg-dark text-white pb-4" style={{ paddingTop: '130px' }}>
        <Container>
          <Row className="gy-4">
            <Col lg={5} md={6}>
              <Image src="/Group 1.png" fluid className="mb-3" alt="Logo" />
              <p className="text-white-50">
                It is a long established fact that a reader <br />
                will be distracted by the readable <br />
                content of a page when looking at its <br />
                layout.
              </p>
              <div className="d-flex gap-3 mt-3 align-items-center">
                <a href="#facebook" className="text-white bg-secondary bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center text-decoration-none" style={{ width: '38px', height: '38px' }} aria-label="Facebook" >
                  <FaFacebookF size={18} />
                </a>
                <a href="#instagram"
                 className="text-white bg-secondary bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center text-decoration-none"
                 style={{ width: '38px', height: '38px' }}  aria-label="Instagram" >
                  <FaInstagram size={18} />
                </a>
                <a href="#twitter"
                  className="text-white bg-secondary bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center text-decoration-none"
                  style={{ width: '38px', height: '38px' }} aria-label="Twitter" >
                  <FaTwitter size={18} />
                </a>
              </div>
            </Col>
            <Col lg={2} md={6}>
              <p className="fw-bold text-uppercase mb-3">Menu</p>
              <ul className="list-unstyled d-flex flex-column gap-2">
                <li>
                  <a href="#home" className="text-white-50 text-decoration-none">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#menu" className="text-white-50 text-decoration-none">
                    Menu
                  </a>
                </li>
                <li>
                  <a href="#directions" className="text-white-50 text-decoration-none">
                    Directions
                  </a>
                </li>
              </ul>
            </Col>
            <Col lg={2} md={6}>
              <p className="fw-bold text-uppercase mb-3">About</p>
              <ul className="list-unstyled d-flex flex-column gap-2">
                <li>
                  <a href="#about" className="text-white-50 text-decoration-none">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#search" className="text-white-50 text-decoration-none">
                    Search
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-white-50 text-decoration-none">
                    Contact Us
                  </a>
                </li>
              </ul>
            </Col>
            <Col lg={3} md={6}>
              <p className="fw-bold text-uppercase mb-3">Contact</p>
              <ul className="list-unstyled d-flex flex-column gap-2">
                <li>
                  <a href="mailto:ha94292226@gmail.com"
                    className="text-white-50 text-decoration-none d-flex align-items-center gap-2" >
                    <FaEnvelope className="text-danger" />
                    <span>ha94292226@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+8801628069404"
                    className="text-white-50 text-decoration-none d-flex align-items-center gap-2">
                    <FaPhoneAlt className="text-danger" />
                    <span>+8801628069404</span>
                  </a>
                </li>
              </ul>
            </Col>
          </Row>
          <Row className="mt-5 pt-3 border-top border-secondary">
            <Col xs={12} className="text-center">
              <p className="mb-0 text-white-50 small">
                Terms of Use, Privacy Policy, Copyright Policy, Accessibility Statement, Share Feedback
              </p>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
};
export default Footer;