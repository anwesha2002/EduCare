import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const StatsSection: React.FC = () => {
    const stats = [
        { number: '10K+', label: 'Assessments Completed' },
        { number: '95%', label: 'Accuracy Rate' },
        { number: '500+', label: 'Career Paths' },
        { number: '24/7', label: 'AI Support' }
    ];

    return (
        <section className="py-5 bg-secondary-custom">
            <Container>
                <Row>
                    {stats.map((stat, index) => (
                        <Col lg={3} md={6} className="mb-4 mb-lg-0" key={index}>
                            <div className="stats-card">
                                <span className="stats-number">{stat.number}</span>
                                <span className="stats-label">{stat.label}</span>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default StatsSection;