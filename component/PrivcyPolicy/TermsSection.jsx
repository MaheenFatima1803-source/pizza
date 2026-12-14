import React from 'react';
import { Container, Card } from 'react-bootstrap';

const TermsSection = () => {
  return (
    <Container className="my-5">
      <Card className="shadow-sm mx-auto" style={{ maxWidth: '800px' }}>
        <Card.Body className="text-center p-4">
          <Card.Title as="h3">
            <span style={{ color: 'red' }}>Introduction</span>
          </Card.Title>
          <Card.Text>
            Sed non dui aliquam, ullamcorper est non, aliquet mauris. Quisque lacus ligula,
            <br />
            dapibus nec dignissim non, tincidunt vel quam. Etiam porttitor iaculis odio.
            <br />
            <br />
            Cras sagittis nunc lectus, in condimentum ligula ornare at. Etiam sagittis
            <br />
            malesuada nisl. Duis volutpat ligula ante. Sed cursus, tortor a pellentesque
            <br />
            pulvinar, lorem ipsum gravida elit, id posuere elit neque in est. Mauris ex justo,
            <br />
            tincidunt at suscipit quis, pretium a mi.
          </Card.Text>

          <Card.Title as="h3">
            <span style={{ color: 'red' }}>Using our services</span>
          </Card.Title>
          <Card.Text>
            Sed luctus tristique est, non tempor ipsum tincidunt in. Vestibulum commodo eu
            <br />
            augue nec maximus. Vestibulum vel metus varius turpis finibus accumsan in eu
            <br />
            ligula. Phasellus semper ornare orci, sit amet fermentum neque faucibus id.
            <br />
            Vestibulum id ante massa.
          </Card.Text>

          <Card.Title as="h3">
            <span style={{ color: 'red' }}>Privacy and copyright protection</span>
          </Card.Title>
          <Card.Text>
            Duis ultrices augue id feugiat commodo. Vivamus eu elit convallis, posuere neque
            <br />
            at, ultricies tortor. Donec eleifend tortor vel laoreet convallis.
            <br />
            <br />
            Aliquam fermentum velit nunc, quis tristique neque imperdiet in. Etiam pretium
            <br />
            fermentum eros vitae scelerisque.
            <br />
            <br />
            Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos
            <br />
            himenaeos. Etiam dignissim urna eget dictum congue.
          </Card.Text>

          <Card.Title as="h3">
            <span style={{ color: 'red' }}>Your content in our services</span>
          </Card.Title>
          <Card.Text>
            Aenean id placerat tortor. Ut vel interdum odio. Mauris vitae tortor augue. Sed
            <br />
            tincidunt, metus id venenatis dictum, nisi felis suscipit neque, pharetra consectetur
            <br />
            nibh eros et lorem. Suspendisse potenti.
            <br />
            <br />
            Vivamus eu massa gravida, facilisis mauris vel, sodales diam. Phasellus at nisi
            <br />
            condimentum, bibendum lacus eu, suscipit erat. Mauris fringilla laoreet tristique.
            <br />
            Sed eleifend tincidunt erat, in cursus felis fringilla sit amet. Morbi commodo est
            <br />
            dapibus metus tincidunt pellentesque.
          </Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default TermsSection;
