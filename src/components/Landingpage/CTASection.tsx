import { Container, Row, Col, Button } from 'react-bootstrap';
import { ArrowRight, Github } from 'lucide-react';
import {useNavigate} from "react-router-dom";

const CTASection = () => {

    const navigate = useNavigate();

    return (
        <section className="cta-section">
            <Container>
                <Row>
                    <Col lg={8} className="mx-auto text-center">
                        <h2 className="cta-title">
                            Ready to Transform Your Career Journey?
                        </h2>
                        <p className="cta-subtitle">
                            Join thousands of professionals who have discovered their perfect career path with EduCare's AI-powered platform.
                        </p>

                        <div className="d-flex flex-wrap justify-content-center align-items-center gap-3">
                            <Button
                                size="lg"
                                style={{
                                    background: 'white',
                                    color: '#6366f1',
                                    border: 'none',
                                    fontWeight: '600',
                                    padding: '12px 30px'
                                }}
                                onClick={()=>navigate("/home")}
                                className="d-flex align-items-center"
                            >
                                Start Free Assessment
                                <ArrowRight className="ms-2" size={18} />
                            </Button>

                            <Button
                                variant="outline-light"
                                size="lg"
                                style={{
                                    fontWeight: '600',
                                    padding: '12px 30px'
                                }}
                                href="https://github.com/anwesha2002/EduCare"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="d-flex align-items-center"
                            >
                                <Github className="me-2" size={18} />
                                View Source
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default CTASection;