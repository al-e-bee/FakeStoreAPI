import { Container, Row, Col } from "react-bootstrap";

import Button from "react-bootstrap/Button";

import Carousel from "react-bootstrap/Carousel";

function HomePage() {
  return (
    <>
      <div className="d-flex flex-column align-items-start gap-2 bg-white border-bottom pt-5 py-5 mb-5 shadow-sm p-5">
        <h1 className="display-5 fw-bold text-dark tracking-tight">Shop EZ</h1>
        <p className="text-muted mb-0 col-lg-6">
          Online shopping made fast, easy, &amp; enjoyable. Find the best
          products at unbeatable prices!
        </p>
      </div>
      <Container className="mt-5 mb-5">
        <Row className="justify-content-center">
          <Col md={10} lg={8} className="px-5 position-relative">
            <Carousel>
              <Carousel.Item>
                <img
                  className="d-block w-100 rounded"
                  src="https://images.pexels.com/photos/4050388/pexels-photo-4050388.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="First slide"
                  style={{ height: "400px", objectFit: "cover" }}
                />
              </Carousel.Item>

              <Carousel.Item>
                <img
                  className="d-block w-100 rounded"
                  src="https://images.pexels.com/photos/7621265/pexels-photo-7621265.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Second slide"
                  style={{ height: "400px", objectFit: "cover" }}
                />
              </Carousel.Item>

              <Carousel.Item>
                <img
                  className="d-block w-100 rounded"
                  src="https://images.pexels.com/photos/6956915/pexels-photo-6956915.jpeg/"
                  alt="Third slide"
                  style={{ height: "400px", objectFit: "cover" }}
                />
              </Carousel.Item>
            </Carousel>
          </Col>
        </Row>

        <div className="text-center mt-4">
          <Button className="btn-basic px-4 mt-3" href="/products">
            Explore Our Products
          </Button>
        </div>
      </Container>
    </>
  );
}

export default HomePage;
