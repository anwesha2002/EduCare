import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { BookOpen } from 'lucide-react';
import {useNavigate} from "react-router-dom";

const Navigation: React.FC = () => {

    const navigate = useNavigate();

    return (
        <Navbar className="navbar-custom" expand="lg" fixed="top">
            <Container>
                <Navbar.Brand className="navbar-brand-custom d-flex align-items-center">
                    <BookOpen className="me-2" size={28} />
                    EduCare
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse className="collapse navbar-collapse bg-primary-light p-4 rounded" id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link href="#features" className="text-primary-custom me-3">
                            Features
                        </Nav.Link>
                        <Nav.Link href="#future" className="text-primary-custom me-3">
                            Roadmap
                        </Nav.Link>
                        <Nav.Link href="#about" className="text-primary-custom me-3">
                            About
                        </Nav.Link>
                        <Button
                            className="btn-primary-custom"
                            onClick={()=>navigate("/home")}
                        >
                            Get Started
                        </Button>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Navigation;