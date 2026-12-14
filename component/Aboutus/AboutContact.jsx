import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

const AboutContent = () => {
  return (
    <section className="py-5">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="mb-4 mb-md-0">
            <h1 className="fw-bold mb-3">About Us</h1>
            <p className="text-muted">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Commodo accumsan at massa cum. Arcu, sed elit mauris, sit interdum. Commodo ultricies cras et, suspendisse viverra elementum ut amet eu. Eu purus ut id mi, nec facilisi sed amet. Nibh iaculis mi tincidunt convallis elementum fermentum commodo at lectus. Sit et ipsum rutrum sit luctus dis aenean donec. Tellus eget aenean sagittis, etiam enim. Adipiscing imperdiet sit augue quam blandit pulvinar purus phasellus. Eget pulvinar lectus scelerisque dolor est lectus commodo erat interdum. Ornare eget risus dapibus arcu nunc sed mi. Adipiscing vitae amet massa at. Eget malesuada diam tempus sit aliquam sem turpis orci in. Lectus lacus aenean rhoncus morbi pharetra semper odio tortor nibh. Tellus quis non id quis ultricies elit ut nulla dictum.
            </p>
            <p className="text-muted">
              Et, morbi mattis mauris, amet tellus natoque at lacus pellentesque. Congue ac nisi, id augue. Vel in volutpat non odio et senectus massa nibh. Nullam scelerisque vel sit risus, pharetra. Commodo commodo.
            </p>
          </Col>

          <Col md={6} className="text-center">
            <Image
              src="/public/Group 27.png"
              alt="About Us Image"
              fluid
              rounded
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutContent;
