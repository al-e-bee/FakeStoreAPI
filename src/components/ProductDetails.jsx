import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button, Modal } from "react-bootstrap";
import axios from "axios";
import { useState, useEffect } from "react";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: "",
    message: "",
    isSuccess: true,
  });

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.error("Error fetching product details:", error);
      });
  }, [id]);

  const handleDelete = () => {
    setShowConfirmDelete(true);
  };

  const confirmDelete = () => {
    setShowConfirmDelete(false);
    axios
      .delete(`https://fakestoreapi.com/products/${id}`)
      .then(() => {
        setModalConfig({
          title: "Success!",
          message: `Product "${product.title}" has been deleted successfully.`,
          isSuccess: true,
        });
        setShowDeleteModal(true);
      })
      .catch((error) => {
        console.error("Error deleting product:", error);
        setModalConfig({
          title: "Error",
          message:
            "An error occurred while trying to delete the product. Please try again later.",
          isSuccess: false,
        });
        setShowDeleteModal(true);
      });
  };

  const handleCloseModal = () => {
    setShowDeleteModal(false);
    if (modalConfig.isSuccess) {
      navigate("/products");
    }
  };

  if (!product) {
    return (
      <Container className="text-center mt-5 py-5">
        <div className="spinner-border text-dark" role="status">
          <span className="visually-hidden">Loading product details...</span>
        </div>
      </Container>
    );
  }

  return (
    <Container className="mt-5 mb-5">
      <Row className="justify-content-center mb-3">
        <Col lg={10} xl={9} className="d-flex justify-content-end">
          <Button
            className="btn-basic"
            onClick={() => navigate(`/products/${id}/edit`)}
          >
            Edit Product
          </Button>
        </Col>
      </Row>
      <Row className="justify-content-center">
        <Col lg={10} xl={9}>
          <Card className="shadow-sm border-0 bg-white p-4">
            <Row className="align-items-center g-4">
              <Col md={6}>
                <div
                  className="d-flex align-items-center justify-content-center bg-white rounded p-3"
                  style={{ height: "450px" }}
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
              </Col>
              <Col md={6}>
                <Card.Body className="d-flex flex-column p-0 h-100">
                  <span className="text-uppercase text-muted small fw-bold tracking-wider mb-2">
                    {product.category}
                  </span>

                  <h1 className="h2 fw-bold text-dark mb-3">{product.title}</h1>

                  <div className="h3 fw-bold text-dark mb-4">
                    ${product.price.toFixed(2)}
                  </div>

                  <hr className="my-2 opacity-25" />

                  <div className="my-3">
                    <h2 className="h6 text-uppercase text-dark fw-bold mb-2">
                      Description
                    </h2>
                    <p className="text-muted" style={{ lineHeight: "1.6" }}>
                      {product.description}
                    </p>
                  </div>

                  <div className="d-flex gap-3 mt-auto pt-4">
                    <Button className="btn-basic py-2.5 px-4 flex-grow-1 ">
                      Add to Cart
                    </Button>
                    <Button
                      className="btn-danger py-2.5 px-3"
                      onClick={handleDelete}
                    >
                      Delete Product
                    </Button>
                  </div>
                </Card.Body>
              </Col>{" "}
            </Row>{" "}
          </Card>
        </Col>
      </Row>

      <Modal show={showConfirmDelete} onHide={() => setShowConfirmDelete(false)} centered>
        <Modal.Header className="border-0 pt-4 px-4" closeButton>
          <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body className="px-4 pb-4 text-muted">
          Are you sure you want to delete "{product?.title}"? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer className="border-0 px-4 pb-4">
          <Button className="btn-secondary" onClick={() => setShowConfirmDelete(false)}>
            Cancel
          </Button>
          <Button className="btn-danger" onClick={confirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showDeleteModal} onHide={handleCloseModal} centered>
        <Modal.Header className="border-0 pt-4 px-4" closeButton>
          <Modal.Title
            className={modalConfig.isSuccess ? "text-success" : "text-danger"}
          >
            {modalConfig.title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="px-4 pb-4 text-muted">
          {modalConfig.message}
        </Modal.Body>
        <Modal.Footer className="border-0 px-4 pb-4">
          <Button
            className={modalConfig.isSuccess ? "btn-success" : "btn-danger"}
            onClick={handleCloseModal}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default ProductDetails;
