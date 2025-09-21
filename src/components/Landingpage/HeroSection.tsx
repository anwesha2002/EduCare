import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { ArrowRight, Sparkles, Target, Users } from 'lucide-react';
import {useNavigate} from "react-router-dom";

const HeroSection: React.FC = () => {

    const navigate = useNavigate();

    return (
        <section className="hero-section d-flex align-items-center">
            <Container className="hero-content">
                <Row className="align-items-center h-auto py-5">
                    <Col lg={6} className="mb-5 mb-lg-0">
                        <h1 className="hero-title">
                            Discover Your Perfect Career Path with{' '}
                            <span className="animated-gradient">AI-Powered Guidance</span>
                        </h1>
                        <p className="hero-subtitle">
                            Transform your career journey with personalized psychometric assessments,
                            AI-driven recommendations, and comprehensive resources tailored to your unique profile.
                        </p>

                        <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
                            <Button
                                className="btn-primary-custom d-flex align-items-center"
                                onClick={()=>navigate("/home")}
                            >
                                Start Your Journey
                                <ArrowRight className="ms-2" size={18} />
                            </Button>
                            <Button
                                className="btn-outline-custom"
                                onClick={()=>navigate("/home")}
                            >
                                Explore Features
                            </Button>
                        </div>

                        <div className="d-flex justify-content-center flex-wrap gap-4 text-muted-custom">
                            <div className="d-flex align-items-center">
                                <Users className="me-2 text-primary" size={16} />
                                <small>10,000+ Career Assessments</small>
                            </div>
                            <div className="d-flex align-items-center">
                                <Target className="me-2 text-primary" size={16} />
                                <small>95% Accuracy Rate</small>
                            </div>
                            <div className="d-flex align-items-center">
                                <Sparkles className="me-2 text-primary" size={16} />
                                <small>AI-Powered Insights</small>
                            </div>
                        </div>
                    </Col>

                    <Col lg={6} className="text-center">
                        <div className="floating">
                            <div
                                className="mx-auto"
                                style={{
                                    width: '400px',
                                    height: '400px',
                                    background: 'linear-gradient(135deg, #6366f1, #ec4899, #06b6d4)',
                                    borderRadius: '50%',
                                    opacity: 0.1,
                                    filter: 'blur(40px)',
                                    animation: 'pulse 2s infinite'
                                }}
                            />
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default HeroSection;