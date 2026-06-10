import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import InputGroup from "react-bootstrap/InputGroup";
import axios from "axios";

const AddNewProduct = () => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [, setSuccessMessage] = useState("");
  const [, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: "",
    message: "",
    isSuccess: true,
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");
    setLoading(true);
    try {
      const payload = {
        title: title,
        price: parseFloat(price) || 0,
        description: description,
        image: "https://i.pravatar.cc/300",
        category: category,
      };

      const res = await axios.post(
        "https://fakestoreapi.com/products",
        payload,
      );
      setSuccessMessage(`Product created (id: ${res.data.id})`);
      setModalConfig({
        title: "Success!",
        message: `Product "${res.data.title || title}" created (id: ${res.data.id})`,
        isSuccess: true,
      });
      setShowModal(true);
      setTitle("");
      setPrice("");
      setDescription("");
      setCategory("");
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err.message ||
        "Failed to create product";
      setErrorMessage(message);
      setModalConfig({
        title: "Error",
        message,
        isSuccess: false,
      });
      setShowModal(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    if (modalConfig.isSuccess) {
      navigate("/products");
    }
  };

  return (
    <Container className="my-4">
      <h2>Add New Product</h2>

      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="productTitle" className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter product title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group controlId="productPrice" className="mb-3">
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

        <Form.Group controlId="productDescription" className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Form.Group>

        <Form.Group controlId="productCategory" className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </Form.Group>

        <Button className="btn-basic" type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Product"}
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

export default AddNewProduct;
