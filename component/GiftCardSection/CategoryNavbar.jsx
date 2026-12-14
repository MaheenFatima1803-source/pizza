import React, { useState } from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';

const CategoryNavbar = () => {
  const [activeCategory, setActiveCategory] = useState('Buffet');
  const categories = [
    'Buffet',
    'Pizza',
    'Chicken',
    'Wings & Tenders',
    'Sides & Beverages',
    'Desserts',
    'Ranch Packs',
    'Catering',
    'Nutrition and Allergens',
  ];
  return (
    <Navbar expand bg="black" variant="dark" sticky="top" className="px-3 custom-nav">
      <Container fluid className="justify-content-center">
        <Nav className="flex-row flex-nowrap justify-content-lg-center gap-3 overflow-auto category-nav-scroll">
          {categories.map((category) => (
            <Nav.Link
              key={category}
              href={`#${category.toLowerCase().replace(/\s+/g, '-')}`}
              active={activeCategory === category}
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory(category); }}
              className="custom-category-link" >
              {category}
            </Nav.Link>
          ))}
        </Nav>
      </Container>
    </Navbar>
  );
};

export default CategoryNavbar;