// src/NavBar/nav.js
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import logo from '../assets/logo.png';

function NavScrollExample() {
  return (
    <Navbar expand="lg"  className="bg-body-tertiary" id="navigation" >
      <Container fluid>
        <Navbar.Brand href="#"><img src={logo} alt="Edusion" /></Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          {/* CENTER MENU */}
          <Nav className="me-auto my-2 my-lg-0" navbarScroll>
            <NavDropdown title="Home" id="nav-home">
              <NavDropdown.Item href="#h1">Home 1</NavDropdown.Item>
              <NavDropdown.Item href="#h2">Home 2</NavDropdown.Item>
              <NavDropdown.Item href="#h3">Home 3</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Pages" id="nav-pages">
              <NavDropdown.Item href="#about">About Us</NavDropdown.Item>
              <NavDropdown.Item href="#instructors1">Instructor Style 1</NavDropdown.Item>
              <NavDropdown.Item href="#instructors2">Instructor Style 2</NavDropdown.Item>
              <NavDropdown.Item href="#events">Events</NavDropdown.Item>
              <NavDropdown.Item href="#event-details">Event Details</NavDropdown.Item>
              <NavDropdown.Item href="#faq">FAQ</NavDropdown.Item>
              <NavDropdown.Item href="#404">404</NavDropdown.Item>
              <NavDropdown.Item href="#register">Registration</NavDropdown.Item>
              <NavDropdown.Item href="#login">Login</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Courses" id="nav-courses">
              <NavDropdown.Item href="#c1">Course Style 1</NavDropdown.Item>
              <NavDropdown.Item href="#c2">Course Style 2</NavDropdown.Item>
              <NavDropdown.Item href="#c3">Course Style 3</NavDropdown.Item>
              <NavDropdown.Item href="#cd1">Course Details Style 1</NavDropdown.Item>
              <NavDropdown.Item href="#cd2">Course Details Style 2</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Blog" id="nav-blog">
              <NavDropdown.Item href="#b1">Standard Blog</NavDropdown.Item>
              <NavDropdown.Item href="#b2">Blog Details</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>

          {/* RIGHT ACTIONS (icons + buttons) */}
          <div className="nav-actions">
            {/* Search icon */}
            <button className="icon-btn" aria-label="Search">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            {/* Cart icon + badge */}
            <div className="cart-wrap">
              <button className="icon-btn" aria-label="Cart">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.6 13a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L21 6H6" />
                </svg>
              </button>
              <span className="cart-badge">0</span>
            </div>

            {/* Login / Sign Up pills */}
            <Button className="btn-login">Login</Button>
            <Button className="btn-signup" variant="light">Sign Up</Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
export default NavScrollExample;
