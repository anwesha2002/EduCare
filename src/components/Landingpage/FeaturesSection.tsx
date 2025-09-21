import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import {
    Brain,
    FileText,
    Search,
    Youtube,
    BarChart3,
    Users,
    BookOpen,
    Lightbulb
} from 'lucide-react';

interface FeatureProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    iconClass: string;
}

const Feature: React.FC<FeatureProps> = ({ icon, title, description, iconClass }) => (
    <Col lg={3} md={6} className="mb-4">
        <Card className="feature-card border-0 h-100">
            <Card.Body>
                <div className={`feature-icon ${iconClass}`}>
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

const FeaturesSection: React.FC = () => {
    const features = [
        {
            icon: <Brain size={24} />,
            title: "Psychometric Testing",
            description: "Comprehensive personality and aptitude assessments tailored for different age groups to identify strengths and career preferences.",
            iconClass: "icon-primary"
        },
        {
            icon: <FileText size={24} />,
            title: "Resume Builder",
            description: "Create professional, ATS-optimized resumes with our intelligent builder that adapts to your career recommendations.",
            iconClass: "icon-secondary"
        },
        {
            icon: <BarChart3 size={24} />,
            title: "AI Career Analysis",
            description: "Get detailed AI-powered analysis of your test results with personalized career path recommendations and growth strategies.",
            iconClass: "icon-accent"
        },
        {
            icon: <Search size={24} />,
            title: "Resource Library",
            description: "Access curated Google and YouTube resources specific to your recommended career paths for continuous learning.",
            iconClass: "icon-success"
        },
        {
            icon: <Users size={24} />,
            title: "Age-Appropriate Content",
            description: "Specialized assessments and guidance for students, professionals, and career changers at every life stage.",
            iconClass: "icon-primary"
        },
        {
            icon: <Lightbulb size={24} />,
            title: "Personalized Insights",
            description: "Receive actionable insights and step-by-step guidance based on your unique personality profile and career goals.",
            iconClass: "icon-secondary"
        },
        {
            icon: <BookOpen size={24} />,
            title: "Learning Pathways",
            description: "Discover structured learning paths with courses, certifications, and skills development for your chosen career.",
            iconClass: "icon-accent"
        },
        {
            icon: <Youtube size={24} />,
            title: "Video Resources",
            description: "Access expertly curated YouTube content including tutorials, interviews, and industry insights for your field.",
            iconClass: "icon-success"
        }
    ];

    return (
        <section id="features" className="py-5 bg-primary-custom">
            <Container>
                <Row className="mb-5">
                    <Col>
                        <h2 className="section-title">Powerful Features for Career Success</h2>
                        <p className="section-subtitle">
                            Everything you need to discover, plan, and pursue your ideal career path
                        </p>
                    </Col>
                </Row>

                <Row>
                    {features.map((feature, index) => (
                        <Feature
                            key={index}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                            iconClass={feature.iconClass}
                        />
                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default FeaturesSection;