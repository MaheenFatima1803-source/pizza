import React, { useState } from 'react';
import { Container, Row, Col, Image, Collapse } from 'react-bootstrap';

const OurServiceSection = () => {
  const [openServices, setOpenServices] = useState({
    service1: false,
    service2: false,
    service3: false,
  });
  const toggleService = (serviceKey) => {
    setOpenServices((prev) => ({
      ...prev,
      [serviceKey]: !prev[serviceKey],
    }));
  };
  return (
    <section className="py-5">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} md={12} className="text-center mb-4 mb-lg-0">
            <div className="d-flex flex-column align-items-center">
              <div className="d-flex justify-content-center align-items-center mb-3"
                style={{  backgroundImage: "url('images/Ellipse 1451 (2).png')",
                backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'contain', }} >
                <Image src="/public/Group 22.png" fluid style={{ maxWidth: '370px' }} />
              </div>
              <Image src="/public/Group 23.png" fluid style={{ maxWidth: '220px' }} />
            </div>
          </Col>

          <Col lg={6} md={12}>
            <h1 className="fw-bold mb-4">
              <span style={{ color: 'black' }}>Our</span>
              <span style={{ color: 'red' }}> Service</span>
            </h1>

            {/* Service 1 */}
            <div className="d-flex align-items-start mb-4">
              <Image src="/public/clock.svg" className="service-icon me-3 mt-1" />
              <div>
                <h6 className="fw-bold mb-1">
                  <span style={{ color: 'black' }}>Delivery in 30 minute</span>
                </h6>
                <p className="text-muted mb-1">
                  It is a long established fact that a <br />
                  reader will be distracted by the
                  <br /> content of{' '}
                  <a href="#service1More" role="button"
                    className="learn-more-btn text-decoration-none"
                    onClick={(e) => {
                      e.preventDefault();
                      toggleService('service1'); }}
                    aria-expanded={openServices.service1} >
                    {openServices.service1 ? 'Show less' : 'Learn more...'} </a>
                </p>

                <Collapse in={openServices.service1}>
                  <div id="service1More">
                    <p className="text-muted small mt-1">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis dolorem modi,
                      sit nisi qui quis obcaecati consequatur? Minus distinctio, mollitia recusandae
                      provident pariatur unde omnis voluptate quo obcaecati expedita. In.
                    </p>
                  </div>
                </Collapse>
              </div>
            </div>

            {/* Service 2 */}
            <div className="d-flex align-items-start mb-4">
              <Image src="/public/truck.svg" className="service-icon me-3 mt-1" />
              <div>
                <h6 className="fw-bold mb-1">
                  <span style={{ color: 'black' }}>Free service</span>
                </h6>
                <p className="text-muted mb-1">
                  It is a long established fact that a<br /> reader will be distracted by the
                  <br /> content of{' '}
                  <a href="#service2More" role="button"
                    className="learn-more-btn text-decoration-none"
                    onClick={(e) => {
                      e.preventDefault();
                      toggleService('service2'); }}
                    aria-expanded={openServices.service2} >
                    {openServices.service2 ? 'Show less' : 'Learn more...'}
                  </a>
                </p>
                <Collapse in={openServices.service2}>
                  <div id="service2More">
                    <p className="text-muted small mt-1">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic quam consequuntur
                      consequatur dicta modi, ipsam amet quae deleniti perspiciatis vero corrupti.
                      Iusto labore unde possimus sit, officia nam! Odio, nihil.
                    </p>
                  </div>
                </Collapse>
              </div>
            </div>

            {/* Service 3 */}
            <div className="d-flex align-items-start mb-3">
              <Image src="/public/pencil-square.svg"
                className="service-icon me-3 mt-1"/>
            <div>
                <h6 className="fw-bold mb-1">
                  <span style={{ color: 'black' }}> Easy to order web or app</span>
                </h6>
                <p className="text-muted mb-1">
                  It is a long established fact that a<br /> reader will be distracted by the
                  <br /> content of{' '}
                  <a href="#service3More" role="button"
                    className="learn-more-btn text-decoration-none"
                    onClick={(e) => {
                      e.preventDefault();
                      toggleService('service3'); }}
                    aria-expanded={openServices.service3} >
                    {openServices.service3 ? 'Show less' : 'Learn more...'}
                  </a>
                </p>
                <Collapse in={openServices.service3}>
                  <div id="service3More">
                    <p className="text-muted small mt-1">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus
                      officiis repellat quod dolorum reprehenderit beatae eveniet labore eum
                      officia odio nobis maiores commodi magnam, voluptas totam architecto,
                      neque distinctio quis.
                    </p>
                  </div>
                </Collapse>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default OurServiceSection;
