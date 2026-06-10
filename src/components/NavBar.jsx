import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";

function NavbarComponent() {
  const location = useLocation();

  return (
    <Navbar
      bg="dark"
      variant="dark"
      expand="lg"
      className="py-3 sticky-top shadow-sm"
    >
      <Container>
        {/* Brand Logo - Uses 'as={Link}' so it routes without reloading the browser */}
        <Navbar.Brand as={Link} to="/" className="fw-bold tracking-tight">
          Shop EZ
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto gap-2">
            {/* Home Link */}
            <Nav.Link as={Link} to="/" active={location.pathname === "/"}>
              Home
            </Nav.Link>

            {/* Products Link */}
            <Nav.Link
              as={Link}
              to="/products"
              active={location.pathname.startsWith("/products")}
            >
              Products
            </Nav.Link>

            {/* Add Product Link */}
            <Nav.Link
              as={Link}
              to="/add-product"
              active={location.pathname === "/add-product"}
            >
              Add Product
            </Nav.Link>

            <NavDropdown title="More" id="navbar-more-dropdown" align="end">
              <NavDropdown.Item
                as={Link}
                to="/products/1/edit"
                active={location.pathname === "/products/1/edit"}
              >
                Edit Product
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;
