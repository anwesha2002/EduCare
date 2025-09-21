import { Card, Badge, Row, Col, ListGroup } from 'react-bootstrap';
import { ExternalLink, Star, TrendingUp, Clock, FileText } from 'lucide-react';
import {useLocation} from "react-router-dom";

interface SEOFactors {
    domain_authority: string;
    content_depth: string;
    update_frequency: string;
}

interface ResourceData {
    rank: number;
    title: string;
    url: string;
    domain: string;
    description: string;
    content_type: string;
    seo_factors: SEOFactors;
    key_benefits: string[];
}

interface ResourceCardProps {
    resource: ResourceData;
}

export function ResourceCard(){
    const location = useLocation()

    if(!location.state) return

    return (
        <div className="d-flex justify-content-center align-items-center gap-3 m-5">
            {location.state.map((items : any)=>(
                <Cards resource={items} />
            ))}
        </div>
    )
}

const Cards = ({ resource } : ResourceCardProps) => {

    console.log(resource)

    const getDomainAuthorityColor = (authority: string) => {
        switch (authority?.toLowerCase()) {
            case 'high': return 'success';
            case 'medium': return 'warning';
            case 'low': return 'danger';
            default: return 'secondary';
        }
    };

    const getContentDepthColor = (depth: string) => {
        switch (depth?.toLowerCase()) {
            case 'comprehensive': return 'success';
            case 'moderate': return 'warning';
            case 'basic': return 'info';
            default: return 'secondary';
        }
    };

    const getUpdateFrequencyColor = (frequency: string) => {
        switch (frequency?.toLowerCase()) {
            case 'recent': return 'success';
            case 'moderate': return 'warning';
            case 'outdated': return 'danger';
            default: return 'secondary';
        }
    };

    // eslint-disable-next-line @typescript-eslint/no-unused-vars,@typescript-eslint/ban-ts-comment
    // @ts-expect-error
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const getContentTypeIcon = (type: string) => {
        switch (type?.toLowerCase()) {
            case 'tutorial': return <FileText size={16} />;
            case 'guide': return <FileText size={16} />;
            case 'documentation': return <FileText size={16} />;
            case 'course': return <TrendingUp size={16} />;
            case 'article': return <FileText size={16} />;
            default: return <FileText size={16} />;
        }
    };

    return (
        <Card
            className=" shadow-sm mb-4"
            style={{
                backgroundColor: '#2d2d2d',
                border: '1px solid #404040',
                transition: 'all 0.3s ease',
                height : "600px"
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(108, 99, 255, 0.2)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            }}
        >
            <Card.Body className="d-flex flex-column">
                {/* Header with Rank and Content Type */}
                <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className="d-flex align-items-center">
                        <Badge
                            bg="primary"
                            className="me-2 d-flex align-items-center"
                            style={{ backgroundColor: '#6c63ff' }}
                        >
                            <Star size={12} className="me-1" />
                            #{resource?.rank}
                        </Badge>
                        {/*<Badge*/}
                        {/*    bg="secondary"*/}
                        {/*    className="d-flex align-items-center"*/}
                        {/*    style={{ backgroundColor: '#404040' }}*/}
                        {/*>*/}
                        {/*    {getContentTypeIcon(resource?.content_type)}*/}
                        {/*    <span className="ms-1">{resource?.content_type}</span>*/}
                        {/*</Badge>*/}
                    </div>
                </div>

                {/* Title and Domain */}
                <div className="mb-3">
                    <h5 className="card-title text-white fw-bold mb-2">
                        {resource?.title || 'Resource Title'}
                    </h5>
                    {resource?.domain && <div className="d-flex align-items-center mb-2">
                        <ExternalLink size={ 14 } className="me-2" style={ { color : '#6c63ff' } }/>
                        <small style={ { color : '#b8b8b8' } }>
                            { resource?.domain || 'example.com' }
                        </small>
                    </div> }
                </div>

                {/* Description */}
                <p className="text-white mb-3" style={{ color: '#b8b8b8', fontSize: '0.9rem' }}>
                    {resource?.description || 'Brief description of content and why it\'s valuable for your career development.'}
                </p>

                {/* SEO Factors */}
                {resource?.seo_factors && <div className="mb-3">
                    <h6 className="text-white mb-2" style={ { fontSize : '0.85rem' } }>SEO Factors</h6>
                    <Row className="g-2">
                        <Col xs={ 4 }>
                            <div className="text-center">
                                <Badge bg={ getDomainAuthorityColor ( resource?.seo_factors?.domain_authority ) }
                                       className="w-100 mb-1">
                                    DA: { resource?.seo_factors?.domain_authority || 'Medium' }
                                </Badge>
                            </div>
                        </Col>
                        <Col xs={ 4 }>
                            <div className="text-center">
                                <Badge bg={ getContentDepthColor ( resource?.seo_factors?.content_depth ) }
                                       className="w-100 mb-1">
                                    { resource?.seo_factors?.content_depth || 'Moderate' }
                                </Badge>
                            </div>
                        </Col>
                        <Col xs={ 4 }>
                            <div className="text-center">
                                <Badge bg={ getUpdateFrequencyColor ( resource?.seo_factors?.update_frequency ) }
                                       className="w-100 mb-1">
                                    <Clock size={ 10 } className="me-1"/>
                                    { resource?.seo_factors?.update_frequency || 'Recent' }
                                </Badge>
                            </div>
                        </Col>
                    </Row>
                </div> }

                {/* Key Benefits */}
                {resource?.key_benefits && <div className="mt-auto">
                    <h6 className="text-white mb-2" style={ { fontSize : '0.85rem' } }>Key Benefits</h6>
                    <ListGroup variant="flush">
                        { (resource?.key_benefits?.length > 0 ? resource.key_benefits : ['Benefit 1' , 'Benefit 2' , 'Benefit 3']).map ( (benefit , index) => (
                            <ListGroup.Item
                                key={ index }
                                className="px-0 py-1 border-0"
                                style={ { backgroundColor : 'transparent' , color : '#b8b8b8' , fontSize : '0.8rem' } }
                            >
                                <span style={ { color : '#6c63ff' } }>•</span> { benefit }
                            </ListGroup.Item>
                        ) ) }
                    </ListGroup>
                </div> }

                {/* Visit Link Button */}
                <div className="mt-3">
                    <a
                        href={resource?.url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-primary btn-sm w-100 d-flex align-items-center justify-content-center"
                        style={{
                            borderColor: '#6c63ff',
                            color: '#6c63ff',
                            backgroundColor: 'transparent',
                            textDecoration: 'none'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#6c63ff';
                            e.currentTarget.style.color = '#ffffff';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.color = '#6c63ff';
                        }}
                    >
                        <ExternalLink size={14} className="me-2" />
                        Visit Resource
                    </a>
                </div>
            </Card.Body>
        </Card>
    );
};

