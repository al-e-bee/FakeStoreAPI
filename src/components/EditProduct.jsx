import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import InputGroup from "react-bootstrap/InputGroup";
import axios from "axios";

const EditProduct = () => {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: "",
    message: "",
    isSuccess: true,
  });

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        const product = response.data;
        setTitle(product.title || "");
        setPrice(String(product.price || ""));
        setDescription(product.description || "");
        setCategory(product.category || "");
        setImage(product.image || "");
      })
      .catch((error) => {
        console.error("Error loading product:", error);
        setModalConfig({
          title: "Error",
          message: "Unable to load product data. Please try again later.",
          isSuccess: false,
        });
        setShowModal(true);
      })
      .finally(() => {
        setLoadingProduct(false);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.put(`https://fakestoreapi.com/products/${id}`, {
        title,
        price: parseFloat(price) || 0,
        description,
        category,
        image,
      });

      setModalConfig({
        title: "Success!",
        message: `Product "${title}" was updated successfully.`,
        isSuccess: true,
      });
      setShowModal(true);
    } catch (error) {
      console.error("Error updating product:", error);
      setModalConfig({
        title: "Error",
        message:
          error?.response?.data?.message ||
          error.message ||
          "Unable to update the product. Please try again.",
        isSuccess: false,
      });
      setShowModal(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  if (loadingProduct) {
    return (
      <Container className="text-center mt-5 py-5">
        <div className="spinner-border text-dark" role="status">
          <span className="visually-hidden">Loading product details...</span>
        </div>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <h2>Edit Product</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="editProductTitle" className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter product title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group controlId="editProductPrice" className="mb-3">
          <Form.Label>Price</Form.Label>
          <InputGroup>
            <InputGroup.Text>$</InputGroup.Text>
            <Form.Control
              type="number"
              step="0.01"
              placeholder="0.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </InputGroup>
        </Form.Group>

        <Form.Group controlId="editProductDescription" className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Form.Group>

        <Form.Group controlId="editProductCategory" className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </Form.Group>

        <Button className="btn-basic" type="submit" disabled={loading}>
          {loading ? "Updating..." : "Update Product"}
        </Button>
      </Form>

      <Modal show={showModal} onHide={handleCloseModal} centered>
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
};

export default EditProduct;
