import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaFacebook, FaInstagram, FaTwitter, FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5 mb-auto"  data-bs-theme="dark">
      <Container>
        <Row>

          {/* Brand Section */}
          <Col md={4} className="mb-4">
            <h4 className="fw-bold text-warning">E-Cart</h4>
            <p>
              Your one-stop destination for quality products at the best prices.
              Fast delivery and trusted shopping experience.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={2} className="mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="footer-link">Home</a></li>
              <li><a href="/products" className="footer-link">Products</a></li>
              <li><a href="/cart" className="footer-link">Cart</a></li>
              <li><a href="/login" className="footer-link">Login</a></li>
            </ul>
          </Col>

          {/* Support */}
          <Col md={3} className="mb-4">
            <h5>Customer Support</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Help Center</a></li>
              <li><a href="#" className="footer-link">Returns</a></li>
              <li><a href="#" className="footer-link">Shipping</a></li>
              <li><a href="#" className="footer-link">Privacy Policy</a></li>
            </ul>
          </Col>

          {/* Newsletter */}
          <Col md={3} className="mb-4">
            <h5>Newsletter</h5>
            <p>Get updates about new products & offers.</p>

            <Form className="d-flex">
              <Form.Control
                type="email"
                placeholder="Email"
                className="me-2"
              />
              <Button variant="warning">Subscribe</Button>
            </Form>

            {/* Social Icons */}
            <div className="mt-3 fs-5">
              <FaFacebook className="me-3 social-icon" />
              <FaInstagram className="me-3 social-icon" />
              <FaTwitter className="me-3 social-icon" />
              <FaGithub className="social-icon" />
            </div>
          </Col>

        </Row>

        <hr className="border-secondary" />

        {/* Bottom Bar */}
        <Row>
          <Col className="text-center">
            <small>
              © {new Date().getFullYear()} E-Cart. All rights reserved.
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;