import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axiosConfig";  // ✅ Use global axios config
import { FaShoppingCart, FaUser, FaUsers } from "react-icons/fa";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";

function StoreNavbar() {
  const [showCategories, setShowCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  // 👉 Load user from localStorage immediately (no API wait)
  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user"));
    if (localUser?.name) {
      setUserName(localUser.name);
    }
  }, []);

  // 👉 Fetch fresh user profile from backend
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await api.get("/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data?.name) {
          setUserName(res.data.name);
          localStorage.setItem("user", JSON.stringify(res.data));
        }
      } catch (err) {
        console.error("❌ Failed to fetch user data:", err.message);
      }
    };

    fetchUser();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUserName(""); // reset UI
    navigate("/login");
  };

  return (
    <Navbar expand="lg" bg="light" className="shadow-sm" sticky="top">
      <Container fluid>
        <Navbar.Brand
          as={Link}
          to="/"
          className="fw-bold"
          style={{ color: "#e86823", fontSize: "1.6rem" }}
        >
          VCart
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />

        <Navbar.Collapse id="navbarScroll" className="justify-content-center">
          <Form
            className="d-flex my-2 my-lg-0 m-lg-5"
            style={{ width: "50%" }}
            onSubmit={handleSearch}
          >
            <Form.Control
              type="search"
              placeholder="Search products..."
              className="me-2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button
              type="submit"
              style={{ backgroundColor: "#e86823", borderColor: "#e86823" }}
            >
              Search
            </Button>
          </Form>

          <Nav className="ms-auto align-items-lg-center mt-3 mt-lg-0" navbarScroll>
            <Nav.Link as={Link} to="/">Home</Nav.Link>

            <NavDropdown
              title="Categories"
              show={showCategories}
              onMouseEnter={() => setShowCategories(true)}
              onMouseLeave={() => setShowCategories(false)}
            >
              <NavDropdown title="Fashion" drop="end">
                <NavDropdown.Item as={Link} to="/fashion/men">Men</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/fashion/women">Women</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/fashion/kids">Kids</NavDropdown.Item>
              </NavDropdown>

              <NavDropdown.Item as={Link} to="/electronics">Electronics</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/footwear">Footwear</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/home-appliances">Home Appliances</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/beauty">Beauty Products</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/groceries">Groceries</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link as={Link} to="/collaborative-cart" className="ms-2">
              <Button
                className="d-flex align-items-center gap-1 text-nowrap"
                style={{ backgroundColor: "#e86823", borderColor: "#e86823" }}
              >
                <FaUsers />
                <span>Collaborative Cart</span>
              </Button>
            </Nav.Link>

            <Nav.Link as={Link} to="/cart" className="d-flex align-items-center gap-1 ms-2">
              <FaShoppingCart />
              <span>Cart</span>
            </Nav.Link>

            <NavDropdown
              title={
                <span className="d-flex align-items-center gap-1">
                  <FaUser />
                  <span>{userName ? `Welcome ${userName}` : "Account"}</span>
                </span>
              }
              align="end"
              className="ms-2"
            >
              {userName ? (
                <>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout} className="text-danger">
                    Logout
                  </NavDropdown.Item>
                </>
              ) : (
                <>
                  <NavDropdown.Item as={Link} to="/login">Login</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/signup">Signup</NavDropdown.Item>
                </>
              )}
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default StoreNavbar;
