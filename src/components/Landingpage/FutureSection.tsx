import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import {
    Zap,
    Linkedin,
    Send,
    Bot,
    Network,
    Briefcase
} from 'lucide-react';

interface FutureFeatureProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const FutureFeature: React.FC<FutureFeatureProps> = ({ icon, title, description }) => (
    <Col lg={4} md={6} className="mb-4">
        <Card className="future-card border-0 h-100">
            <Card.Body>
                <div className="feature-icon icon-accent mb-3">
                    {icon}
                </div>
                <Card.Title className="h5 text-primary-custom mb-3">
                    {title}
                </Card.Title>
                <Card.Text className="text-secondary-custom">
                    {description}
                </Card.Text>
            </Card.Body>
        </Card>
    </Col>
);

const FutureSection: React.FC = () => {
    const futureFeatures = [
        {
            icon: <Bot size={24} />,
            title: "Automated Job Applications",
            description: "AI will automatically apply to relevant job positions using your optimized resume across major job hunting platforms like LinkedIn, Indeed, and Glassdoor."
        },
        {
            icon: <Network size={24} />,
            title: "Smart LinkedIn Networking",
            description: "Automatically send connection requests to professionals at companies where you've applied, expanding your network strategically."
        },
        {
            icon: <Briefcase size={24} />,
            title: "Multi-Platform Integration",
            description: "Seamlessly integrate with top job platforms including Naukri, Monster, AngelList, and company career pages for comprehensive job search automation."
        },
        {
            icon: <Send size={24} />,
            title: "Personalized Outreach",
            description: "Generate and send personalized messages to hiring managers and team members based on your profile and the specific role you're applying for."
        },
        {
            icon: <Zap size={24} />,
            title: "Real-time Job Matching",
            description: "Get instant notifications when new positions match your career profile and preferences, with automated application capabilities."
        },
        {
            icon: <Linkedin size={24} />,
            title: "LinkedIn Profile Optimization",
            description: "AI-powered LinkedIn profile enhancement with keyword optimization, content suggestions, and professional network growth strategies."
        }
    ];

    return (
        <section id="future" className="py-5 bg-primary-custom">
            <Container>
                <Row className="mb-5">
                    <Col>
                        <h2 className="section-title">The Future of Career Automation</h2>
                        <p className="section-subtitle">
                            Revolutionary features coming soon to transform how you search and apply for jobs
                        </p>
                    </Col>
                </Row>

                <Row>
                    {futureFeatures.map((feature, index) => (
                        <FutureFeature
                            key={index}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default FutureSection;