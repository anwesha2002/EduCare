import {useEffect , useState} from "react";
import { Button , Card , Col , Container , ListGroup , Modal , Row} from "react-bootstrap";
import { Globe , Search , TrendingUp ,  Play , Calendar} from "lucide-react";
import type {Resources} from "../Models/Resources.ts";

// interface QualityAssurance {
//   relevance_score: number;
//   content_quality: string;
//   last_updated: string;
// }

// interface CareerData {
//   search_keyword: string;
//   google_resources: string[];
//   youtube_resources: string[];
//   quality_assurance: QualityAssurance;
// }

export const CareerResources = () => {
  const [selectedCareer, setSelectedCareer] = useState<Resources | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [resources, setResources] = useState<Resources | null>(null);


    useEffect ( () => {
        const resource = localStorage.getItem("resources")
        if(!resource) return
        setResources(JSON.parse(resource))
    } , [] );

  // Sample data structure based on the provided format
  // const careerData: Record<string, CareerData> = {
  //   'Business Analyst': {
  //     search_keyword: 'Business Analyst',
  //     google_resources: [
  //       'Business Analysis Fundamentals',
  //       'Requirements Gathering Techniques',
  //       'Process Improvement Strategies'
  //     ],
  //     youtube_resources: [
  //       'BA Career Path Guide',
  //       'Business Analysis Tools Tutorial',
  //       'Stakeholder Management Best Practices'
  //     ],
  //     quality_assurance: {
  //       relevance_score: 94,
  //       content_quality: 'Excellent',
  //       last_updated: '2024-01-15'
  //     }
  //   },
  //   'Cybersecurity Specialist': {
  //     search_keyword: 'Cybersecurity Specialist',
  //     google_resources: [
  //       'Network Security Fundamentals',
  //       'Ethical Hacking Techniques',
  //       'Security Compliance Standards'
  //     ],
  //     youtube_resources: [
  //       'Cybersecurity Career Roadmap',
  //       'Penetration Testing Tutorial',
  //       'Security Certification Guide'
  //     ],
  //     quality_assurance: {
  //       relevance_score: 96,
  //       content_quality: 'Excellent',
  //       last_updated: '2024-01-20'
  //     }
  //   },
  //   'Data Analyst / Scientist': {
  //     search_keyword: 'Data Analyst / Scientist',
  //     google_resources: [
  //       'Statistical Analysis Methods',
  //       'Machine Learning Algorithms',
  //       'Data Visualization Techniques'
  //     ],
  //     youtube_resources: [
  //       'Data Science Career Guide',
  //       'Python for Data Analysis',
  //       'SQL for Data Scientists'
  //     ],
  //     quality_assurance: {
  //       relevance_score: 92,
  //       content_quality: 'Excellent',
  //       last_updated: '2024-01-18'
  //     }
  //   },
  //   'FinTech Developer': {
  //     search_keyword: 'FinTech Developer',
  //     google_resources: [
  //       'Blockchain Development',
  //       'Payment Gateway Integration',
  //       'Financial API Documentation'
  //     ],
  //     youtube_resources: [
  //       'FinTech Development Course',
  //       'Cryptocurrency Programming',
  //       'Banking Software Architecture'
  //     ],
  //     quality_assurance: {
  //       relevance_score: 89,
  //       content_quality: 'Very Good',
  //       last_updated: '2024-01-12'
  //     }
  //   },
  //   'IT Consultant': {
  //     search_keyword: 'IT Consultant',
  //     google_resources: [
  //       'IT Strategy Planning',
  //       'Technology Assessment',
  //       'Digital Transformation Guide'
  //     ],
  //     youtube_resources: [
  //       'IT Consulting Best Practices',
  //       'Client Management Skills',
  //       'Technology Trends Analysis'
  //     ],
  //     quality_assurance: {
  //       relevance_score: 87,
  //       content_quality: 'Very Good',
  //       last_updated: '2024-01-10'
  //     }
  //   },
  //   'Product Manager': {
  //     search_keyword: 'Product Manager',
  //     google_resources: [
  //       'Product Strategy Framework',
  //       'User Experience Research',
  //       'Agile Product Management'
  //     ],
  //     youtube_resources: [
  //       'Product Management Masterclass',
  //       'Product Roadmap Planning',
  //       'Stakeholder Communication'
  //     ],
  //     quality_assurance: {
  //       relevance_score: 93,
  //       content_quality: 'Excellent',
  //       last_updated: '2024-01-22'
  //     }
  //   },
  //   'Software Engineer': {
  //     search_keyword: 'Software Engineer',
  //     google_resources: [
  //       'Software Development Lifecycle',
  //       'Code Architecture Patterns',
  //       'Testing and Debugging'
  //     ],
  //     youtube_resources: [
  //       'Programming Career Guide',
  //       'Full Stack Development',
  //       'System Design Interview'
  //     ],
  //     quality_assurance: {
  //       relevance_score: 95,
  //       content_quality: 'Excellent',
  //       last_updated: '2024-01-25'
  //     }
  //   },
  //   'Tech Entrepreneur': {
  //     search_keyword: 'Tech Entrepreneur',
  //     google_resources: [
  //       'Startup Strategy Guide',
  //       'Tech Business Models',
  //       'Venture Capital Funding'
  //     ],
  //     youtube_resources: [
  //       'Startup Success Stories',
  //       'Building Tech Teams',
  //       'Product Market Fit'
  //     ],
  //     quality_assurance: {
  //       relevance_score: 88,
  //       content_quality: 'Very Good',
  //       last_updated: '2024-01-14'
  //     }
  //   }
  // };

    // eslint-disable-next-line @typescript-eslint/no-unused-vars,@typescript-eslint/ban-ts-comment
    // @ts-expect-error
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const getQualityBadgeColor = (score: number) => {
    if (score >= 90) return 'success';
    if (score >= 80) return 'warning';
    return 'secondary';
  };

  const handleCardClick = (career: Resources) => {
    setSelectedCareer(career);
    setShowModal(true);
  };

  return (
    <div style={{ backgroundColor: '#1a1a1a', minHeight: '100vh', color: '#ffffff' }}>
      <Container fluid className="py-5">
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-3" style={{ color: '#ffffff' }}>
            <TrendingUp className="me-3" size={48} style={{ color: '#6c63ff' }} />
            Career Development Hub
          </h1>
          <p className="lead" style={{ color: '#b8b8b8' }}>
            Explore comprehensive resources for your technology career journey
          </p>
        </div>

        <Row className="g-4">
          {resources && Object.entries(resources).map(([key, data]) => (
            <Col key={key} xs={12} md={6} lg={4}>
              <Card
                className=" shadow-sm"
                style={{
                  backgroundColor: '#2d2d2d',
                  border: '1px solid #404040',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                    height : "250px"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(108, 99, 255, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                }}

              >
                <Card.Body className="d-flex flex-column">
                  {/*<div className="d-flex justify-content-between align-items-start mb-3">*/}
                  {/*  <h5 className="card-title text-white fw-bold">{key}</h5>*/}
                  {/*  <Badge*/}
                  {/*    bg={getQualityBadgeColor(data.quality_assurance.relevance_score)}*/}
                  {/*    className="ms-2"*/}
                  {/*  >*/}
                  {/*    {data.quality_assurance.relevance_score}%*/}
                  {/*  </Badge>*/}
                  {/*</div>*/}

                  <div className="mb-3">
                    <div className="d-flex align-items-center mb-2">
                      <Globe size={16} className="me-2" style={{ color: '#6c63ff' }} />
                      <small style={{ color: '#b8b8b8' }}>
                        {data.google_resources.length} Resources
                      </small>
                    </div>
                    <div className="d-flex align-items-center mb-2">
                      <Play size={16} className="me-2" style={{ color: '#ff4757' }} />
                      <small style={{ color: '#b8b8b8' }}>
                        {data.youtube_resources.length} Videos
                      </small>
                    </div>
                    <div className="d-flex align-items-center">
                      <Calendar size={16} className="me-2" style={{ color: '#2ed573' }} />
                      <small style={{ color: '#b8b8b8' }}>
                        {data.quality_assurance.search_date}
                      </small>
                    </div>
                  </div>

                  <div className="mt-auto">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="w-100"
                      style={{
                        borderColor: '#6c63ff',
                        color: '#6c63ff',
                        backgroundColor: 'transparent'
                      }}
                      onClick={()=>handleCardClick(data)}
                    >
                      <Search size={14} className="me-2" />
                      Explore Resources
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Additional Categories */}
        {/*<Row className="g-4 mt-4">*/}
        {/*  <Col xs={12} md={6}>*/}
        {/*    <Card*/}
        {/*      className="text-center shadow-sm"*/}
        {/*      style={{*/}
        {/*        backgroundColor: '#2d2d2d',*/}
        {/*        border: '1px solid #404040'*/}
        {/*      }}*/}
        {/*    >*/}
        {/*      <Card.Body>*/}
        {/*        <h5 className="text-white mb-3">*/}
        {/*          <Users className="me-2" style={{ color: '#6c63ff' }} />*/}
        {/*          Commerce*/}
        {/*        </h5>*/}
        {/*        <p style={{ color: '#b8b8b8' }}>*/}
        {/*          Explore e-commerce development and digital business strategies*/}
        {/*        </p>*/}
        {/*        <Badge bg="info">Coming Soon</Badge>*/}
        {/*      </Card.Body>*/}
        {/*    </Card>*/}
        {/*  </Col>*/}
        {/*  <Col xs={12} md={6}>*/}
        {/*    <Card*/}
        {/*      className="text-center shadow-sm"*/}
        {/*      style={{*/}
        {/*        backgroundColor: '#2d2d2d',*/}
        {/*        border: '1px solid #404040'*/}
        {/*      }}*/}
        {/*    >*/}
        {/*      <Card.Body>*/}
        {/*        <h5 className="text-white mb-3">*/}
        {/*          <TrendingUp className="me-2" style={{ color: '#6c63ff' }} />*/}
        {/*          Technology*/}
        {/*        </h5>*/}
        {/*        <p style={{ color: '#b8b8b8' }}>*/}
        {/*          Stay updated with the latest technology trends and innovations*/}
        {/*        </p>*/}
        {/*        <Badge bg="info">Coming Soon</Badge>*/}
        {/*      </Card.Body>*/}
        {/*    </Card>*/}
        {/*  </Col>*/}
        {/*</Row>*/}
      </Container>

      {/* Resource Details Modal */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        size="lg"
        className="text-white"
      >
        <Modal.Header
          closeButton
          style={{ backgroundColor: '#2d2d2d', borderBottom: '1px solid #404040' }}
          closeVariant="white"
        >
          <Modal.Title style={{ color: '#ffffff' }}>
            {selectedCareer?.search_keyword}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: '#1a1a1a', color: '#ffffff' }}>
          {selectedCareer && (
            <>
              <Row className="mb-4">
                <Col md={6}>
                  <h6 className="mb-3">
                    <Globe className="me-2" style={{ color: '#6c63ff' }} />
                    Google Resources
                  </h6>
                  <ListGroup variant="flush">
                    {selectedCareer.google_resources.map((resource, index) => (
                      <ListGroup.Item
                        key={index}
                        style={{ backgroundColor: '#2d2d2d', color: '#ffffff', border: '1px solid #404040', wordWrap : "break-word" }}
                      >
                          <a target="_blank" href={resource?.url}>{resource?.url}</a>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </Col>
                <Col md={6}>
                  <h6 className="mb-3">
                    <Play className="me-2" style={{ color: '#ff4757' }} />
                    YouTube Resources
                  </h6>
                  <ListGroup variant="flush">
                    {selectedCareer.youtube_resources.map((resource, index) => (
                      <ListGroup.Item
                        key={index}
                        style={{ backgroundColor: '#2d2d2d', color: '#ffffff', border: '1px solid #404040' }}
                      >
                          <a target="_blank" href={resource?.url}>{resource?.url}</a>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </Col>
              </Row>

            </>
          )}
        </Modal.Body>
        <Modal.Footer style={{ backgroundColor: '#2d2d2d', borderTop: '1px solid #404040' }}>
          <Button
            variant="secondary"
            onClick={() => setShowModal(false)}
            style={{ backgroundColor: '#404040', borderColor: '#404040' }}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

