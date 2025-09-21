import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { BookOpen, Github, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="footer-custom">
            <Container>
                <Row>
                    <Col lg={4} className="mb-4 mb-lg-0">
                        <div className="d-flex align-items-center mb-3">
                            <BookOpen className="me-2 text-primary" size={28} />
                            <h5 className="text-primary-custom mb-0">EduCare</h5>
                        </div>
                        <p className="text-muted-custom">
                            Empowering careers through AI-driven psychometric assessments and personalized guidance.
                        </p>
                    </Col>

                    <Col lg={4} className="mb-4 mb-lg-0">
                        <h6 className="text-primary-custom mb-3">Quick Links</h6>
                        <div className="d-flex flex-column">
                            <a
                                href="https://edu-care-nu.vercel.app/"
                                className="text-muted-custom text-decoration-none mb-2 d-flex align-items-center"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <ExternalLink className="me-2" size={14} />
                                Live Application
                            </a>
                            <a
                                href="https://github.com/anwesha2002/EduCare"
                                className="text-muted-custom text-decoration-none mb-2 d-flex align-items-center"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Github className="me-2" size={14} />
                                Source Code
                            </a>
                        </div>
                    </Col>

                    <Col lg={4}>
                        <h6 className="text-primary-custom mb-3">Features</h6>
                        <div className="d-flex flex-column text-muted-custom">
                            <small className="mb-2">• Psychometric Testing</small>
                            <small className="mb-2">• AI Career Analysis</small>
                            <small className="mb-2">• Resume Building</small>
                            <small className="mb-2">• Resource Library</small>
                        </div>
                    </Col>
                </Row>

                <hr className="border-secondary my-4" />

                <Row className="align-items-center">
                    <Col md={6}>
                        <p className="text-muted-custom mb-0">
                            &copy; 2025 EduCare. Built with ❤️ for career empowerment.
                        </p>
                    </Col>
                    <Col md={6} className="text-md-end">
                        <p className="text-muted-custom mb-0">
                            Powered by AI • Made for the Future
                        </p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;