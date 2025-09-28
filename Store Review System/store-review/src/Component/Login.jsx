import React, { useState } from 'react';
import { loginUser, storeToken, storeUserRole } from '../Services/UserService';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { Form, Button, Container, Row, Col, Card } from 'react-bootstrap';
import Lottie from "lottie-react";
import bookLoader from "../assets/BookLoader.json";

function LoginForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await loginUser(formData);

      if (response.status === 200) {
        const { token, role } = response.data;

        storeToken(token);       // save token
        storeUserRole(role);     // save role in localStorage/sessionStorage

        toast.success("Login successful!");

        setTimeout(() => {
          if (role === "ADMIN") {
            navigate('/admin/dashboard');
          } else if (role === "STORE_OWNER") {
            navigate('/owner/dashboard');
          } else {
            navigate('/user/home');
          }
        }, 1000);
      }
    } catch (error) {
      setLoading(false);

      if (error.response?.status === 400) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong...!");
      }
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      {loading ? (
        <Lottie animationData={bookLoader} loop={true} style={{ width: 200, height: 200 }} />
      ) : (
        <Row>
          <Col>
            <Card className="p-4 shadow-sm">
              <Card.Body>
                <Card.Title className="text-center mb-4">Login</Card.Title>
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Enter email"
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      placeholder="Password"
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Button variant="primary" type="submit" className="w-100">
                    Login
                  </Button>
                </Form>
                <div className="text-center mt-3">
                  <small>
                    Don't have an account? <Link to="/register">Register here</Link>
                  </small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
}

export default LoginForm;
