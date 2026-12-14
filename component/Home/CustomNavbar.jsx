import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import '../../App.css';
function CustomNavbar() {
  const location = useLocation();
  return (
    <Navbar expand="lg" bg="light" variant="light" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="me-4">
          <img src="/Group 1.png" height="40" alt="Logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav">
          <Nav variant="underline" activeKey={location.pathname}           
            className="custom-nav-underline mx-auto align-items-center text-center ps-lg-5 gap-3 gap-lg-4 my-3 my-lg-0">
            <Nav.Item>
              <Nav.Link as={Link} to="/" eventKey="/" className="px-3 fw-medium">
                Home
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={Link} to="/contact" eventKey="/contact" className="px-3 fw-medium">
                Contact
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={Link} to="/about" eventKey="/about" className="px-3 fw-medium">
                About Us
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={Link} to="/privacy-policy" eventKey="/privacy-policy" className="px-3 fw-medium">
                Privacy Policy
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={Link} to="/gift-cards" eventKey="/gift-cards" className="px-3 fw-medium">
                GiftCards
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={Link} to="/catering" eventKey="/catering" className="px-3 fw-medium">
                Catering
              </Nav.Link>
            </Nav.Item>
          </Nav>
          <div className="d-flex flex-column flex-lg-row align-items-center justify-content-center gap-3 mb-3 mb-lg-0">
            <Button variant="link"
              className="border-0 bg-transparent p-0 text-decoration-none text-dark d-inline-flex align-items-center gap-2" >
              <img src="/Group 3.png" width="20" height="20" alt="Location" />
              Houston
            </Button>
            <Button to="/shop" variant="danger"
              className="px-4 text-capitalize d-inline-flex align-items-center" >
              <img src="/Group 2.png" width="20" height="20" className="me-2" alt="Order" />
              start order
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default CustomNavbar;
