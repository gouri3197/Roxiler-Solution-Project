import React from "react";
import '../assets/NavbarStyle.css';
import { Navbar, Nav, Container } from "react-bootstrap";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { getToken } from "../Services/UserService";

export function Navigationbar() {
  const navigate = useNavigate();
  const handleLogout = () => {
        //removeToken();
        navigate("/");
    }
  return (
    <Navbar className="custom-navbar" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand href="#home">Rate your Store</Navbar.Brand> 
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="/home">Home</Nav.Link>
           <Nav.Link href="/submit-review">Add</Nav.Link>
             <Nav.Link href="/review-list" >Review</Nav.Link>
           
            <Nav.Link href="#contact">Contact</Nav.Link>
            <Nav.Link to="/logout" className="nav-link">
              <i className="bi bi-box-arrow-right me-1" onClick={handleLogout}></i>
            </Nav.Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}



export function RenderNavBar() {
  const location = useLocation();
  return (
    <div>
      {
        location.pathname !== "/" && location.pathname !== "/register" ? <Navigationbar /> : null
      }
    </div>
  )
}
export function PrivateRoute(){
  const token = getToken();
 
   return token ? <Outlet /> : <Navigate to="/" />;
}