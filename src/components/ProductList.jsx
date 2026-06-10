import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import axios from "axios";

function ProductList() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, []);

  return (
    <>
      <div className="bg-white border-bottom py-5 mb-5 shadow-sm">
        <Container>
          <h1 className="display-5 fw-bold text-dark tracking-tight">
            Our Products
          </h1>
          <p className="text-muted mb-0 col-lg-6">
            Discover amazing products at great prices!
          </p>
        </Container>
      </div>
      <Container className="mt-5">
        <Row>
          {products.map((product) => (
            <Col key={product.id} sm={12} md={6} lg={4} xl={3} className="mb-4">
              <Card className="h-100 shadow-sm border-0 bg-white p-1">
                <div
                  style={{
                    height: "250px",
                    backgroundColor: "#fff",
                    padding: "5px",
                  }}
                >
                  <Card.Img
                    variant="top"
                    src={product.image}
                    style={{
                      maxHeight: "100%",
                      maxWidth: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>
                <Card.Body className="d-flex flex-column">
                  <Card.Title
                    className="h6 fw-bold text-dark line-clamp-2 w-100"
                    style={{
                      height: "40px",
                      overflow: "hidden",
                      lineHeight: "20px",
                    }}
                  >
                    {product.title.length > 45
                      ? product.title.slice(0, 45) + " ... "
                      : product.title}
                  </Card.Title>
                  <div className="mt-auto">
                    <Card.Text className="fw-bold fs-5 mb-3">
                      ${product.price.toFixed(2)}
                    </Card.Text>
                    <div className="d-flex gap-2 justify-content-center">
                      <Button
                        className="btn-default px-3"
                        onClick={() => navigate(`/products/${product.id}`)}
                      >
                        Details
                      </Button>{" "}
                      <Button className="btn-basic px-3 ">Add to Cart</Button>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}

export default ProductList;
