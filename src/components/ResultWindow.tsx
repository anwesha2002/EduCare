import {useLocation , useNavigate} from "react-router-dom";
import type {AIResponse} from "../Models/AIResponse.ts";
import {
    GraduationCap,
    TrendingUp,
    Target,
    Brain,
    BookOpen,
    Users,
    Star,
    ArrowRight,
    Award,
    CheckCircle,
    Lightbulb,
    Heart,
    PieChart,
    Trophy
} from 'lucide-react';
import {useEffect , useState} from "react";
import {Alert , Badge , Button , Card , Col , Container , ListGroup , Row} from "react-bootstrap";
import {WebResourcesFinder} from "../AI_Setup/generateAiResponse.ts";



const CircularProgress = ({ percentage, size = 120 } : { percentage: number; size?: number }) => {
    const radius = (size - 20) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;

    return (
        <div className="d-flex justify-content-center align-items-center">
            <div style={{ position: 'relative', width: size, height: size }}>
                <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="#e9ecef"
                        strokeWidth="8"
                        fill="none"
                    />
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="#0d6efd"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={strokeDasharray}
                        strokeLinecap="round"
                        style={{ transition: 'stroke-dasharray 1s ease-in-out' }}
                    />
                </svg>
                <div
                    className="position-absolute top-50 start-50 translate-middle text-center"
                    style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0d6efd' }}
                >
                    {percentage}%
                </div>
            </div>
        </div>
    );
};

const ScoreCard = ({ title, score, isHighest, variant = 'light' } : { title: string; score: number; isHighest?: boolean; variant?: string }) => (
    <Card className={`h-100 text-center ${isHighest ? 'border-primary' : ''}`} bg={isHighest ? 'primary' : variant}>
        <Card.Body>
            <Card.Title className={isHighest ? 'text-white' : 'text-dark'}>
                {title}
                {isHighest && <Trophy className="ms-2" />}
            </Card.Title>
            <div className={`display-4 fw-bold ${isHighest ? 'text-white' : 'text-primary'}`}>
                {score}%
            </div>
            {isHighest && (
                <Badge bg="warning" className="mt-2">
                    <Star className="me-1" />
                    Highest Score
                </Badge>
            )}
        </Card.Body>
    </Card>
);

export function ResultWindow() {

    const location = useLocation()
    const [data, setData] = useState<AIResponse>()
    // eslint-disable-next-line @typescript-eslint/no-unused-vars,@typescript-eslint/ban-ts-comment
    // @ts-expect-error
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [keyword, setKeyword] = useState<string[]>([]);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars,@typescript-eslint/ban-ts-comment
    // @ts-expect-error
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [resources, setResources] = useState(null);
    const [loading, setLoading] = useState(false);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars,@typescript-eslint/ban-ts-comment
    // @ts-expect-error
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [error, setError] = useState(null);

    const navigate = useNavigate()

    useEffect ( () => {
        const reasult = localStorage.getItem("AIResponse")
        if(!reasult) return

        console.log(JSON.parse(reasult))
        setData(JSON.parse(reasult))
    } , [] );

    if(!data) return

    console.log(location.state)

    async function findLearningResources() {

        // setKeyword()

        if(!data) return
        setLoading(true)
        const finder = new WebResourcesFinder();

        const arrayList = Object.entries(data['scores']).sort(([,val1],[,val2])=>val2-val1).map(([val1,])=>{return val1 }).slice(0,2)


        try {
            // Example 1: Single keyword search
            // console.log(arrayList[0]);
            // const reactResources = await finder.findResourcesWithRetry(arrayList[0]);
            //
            // console.log('Google Resources:', reactResources.google_resources.length);
            // console.log('YouTube Resources:', reactResources.youtube_resources.length);
            // console.log('Learning Path:', reactResources.learning_path_suggestion);


            // Example 2: Multiple keywords
            const keywords = arrayList

            keywords.splice(2,0,...data.career_prospects.long_term_careers)

            console.log(keywords)

            console.log('Finding resources for multiple topics...');
            const multipleResources = await finder.findMultipleResources(keywords);

            console.log(multipleResources)

            localStorage.setItem("resources", JSON.stringify(multipleResources))
            setLoading(false)

            if(!loading) navigate("/resources")

            // Object.keys(multipleResources).forEach(keyword => {
            //     const data = multipleResources[keyword];
            //     if (!data.error) {
            //         console.log(`${keyword}: Found ${data.google_resources?.length || 0} Google + ${data.youtube_resources?.length || 0} YouTube resources`);
            //     } else {
            //         console.log(`${keyword}: Error - ${data.error}`);
            //     }
            // });

            // return reactResources;

        } catch (error) {
            console.error('Resource finding failed:', error);
        }


    }


    // const searchResources = async () => {
    //     if (!keyword.trim()) return;
    //
    //     setLoading(true);
    //     setError(null);
    //
    //     try {
    //         const finder = new WebResourcesFinder();
    //         const results = await finder.findResourcesWithRetry(keyword);
    //         setResources(results);
    //     } catch (err : any) {
    //         setError(err.message);
    //     }
    //
    //     setLoading(false);
    // };

    const getConfidenceBadgeVariant = (level: string) => {
        switch (level.toLowerCase()) {
            case 'high': return 'success';
            case 'medium': return 'warning';
            case 'low': return 'danger';
            default: return 'secondary';
        }
    };

    const highestScore = Math.max(data.scores.arts, data.scores.commerce, data.scores.science, data.scores.technology);

    return (
        <Container style={{backgroundColor : "#3c4469"}} fluid className="py-5  min-vh-100">
            <Container>
                {/* Header */}
                <Row className="mb-5">
                    <Col>
                        <div className="text-center">
                            <div className="d-inline-flex align-items-center gap-3 mb-4">
                                <div className="p-3 bg-primary rounded-circle">
                                    <GraduationCap size={32} className="text-white" />
                                </div>
                                <h1 className="display-4 fw-bold text-primary mb-0 text-white">
                                    Career Pathway Analysis
                                </h1>
                            </div>
                            <p className="lead text-white">
                                Comprehensive analysis and recommendations for your academic and career journey
                            </p>
                        </div>
                    </Col>
                </Row>

                {/* Primary Recommendation */}
                <Row className="mb-5">

                    <Col >
                        <Card style={{ maxHeight: '400px', width : "100%" }} className="shadow-lg border-0  ">
                            <Card.Header className="bg-primary text-white">
                                <div className="d-flex align-items-center gap-3">
                                    <Target size={24} />
                                    <h3 className="mb-0">Primary Recommendation</h3>
                                    <Badge bg={getConfidenceBadgeVariant(data.primary_recommendation.confidence_level)}>
                                        {data.primary_recommendation.confidence_level} Confidence
                                    </Badge>
                                </div>
                            </Card.Header>
                            <Card.Body  className="p-4 ">
                                <Row >
                                    <Col lg={8}>
                                        <h4 className="text-primary mb-3">
                                            {data.primary_recommendation.pathway}
                                        </h4>
                                        <p className="text-muted lead">
                                            {data.primary_recommendation.reasoning}
                                        </p>
                                    </Col>
                                    <Col lg={4} className="d-flex align-items-center justify-content-center">
                                        <CircularProgress percentage={data.primary_recommendation.score_percentage} />
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Score Breakdown */}
                <Row className="mb-5">
                    <Col>
                        <Card style={{ maxHeight: '350px', width : "100%" }} className="shadow border-0">
                            <Card.Header className="bg-info text-white">
                                <div className="d-flex align-items-center gap-3">
                                    <PieChart size={24} />
                                    <h3 className="mb-0">Score Breakdown</h3>
                                </div>
                            </Card.Header>
                            <Card.Body className="p-4">
                                <Row className="g-4">
                                    <Col md={3}>
                                        <ScoreCard
                                            title="Commerce"
                                            score={data.scores.commerce}
                                            isHighest={data.scores.commerce === highestScore}
                                        />
                                    </Col>
                                    <Col md={3}>
                                        <ScoreCard
                                            title="Technology"
                                            score={data.scores.technology}
                                            isHighest={data.scores.technology === highestScore}
                                        />
                                    </Col>
                                    <Col md={3}>
                                        <ScoreCard
                                            title="Science"
                                            score={data.scores.science}
                                            isHighest={data.scores.science === highestScore}
                                        />
                                    </Col>
                                    <Col md={3}>
                                        <ScoreCard
                                            title="Arts"
                                            score={data.scores.arts}
                                            isHighest={data.scores.arts === highestScore}
                                        />
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Career Prospects */}
                <Row className="mb-5">
                    <Col>
                        <Card style={{ maxHeight: '600px', width : "100%" }} className="shadow border-0">
                            <Card.Header className="bg-success text-white">
                                <div className="d-flex align-items-center gap-3">
                                    <TrendingUp size={24} />
                                    <h3 className="mb-0">Career Prospects</h3>
                                </div>
                            </Card.Header>
                            <Card.Body className="p-4">
                                <Row className="g-4">
                                    <Col lg={4}>
                                        <Card className="h-100 border-primary">
                                            <Card.Header className="bg-primary text-white">
                                                <div className="d-flex align-items-center gap-2">
                                                    <GraduationCap size={20} />
                                                    <h5 className="mb-0">Higher Education</h5>
                                                </div>
                                            </Card.Header>
                                            <Card.Body>
                                                <ListGroup variant="flush">
                                                    {data.career_prospects.higher_education.map((item, index) => (
                                                        <ListGroup.Item key={index} className="border-0 px-0">
                                                            <small className="text-muted">{item}</small>
                                                        </ListGroup.Item>
                                                    ))}
                                                </ListGroup>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col lg={4}>
                                        <Card className="h-100 border-warning">
                                            <Card.Header className="bg-warning text-dark">
                                                <div className="d-flex align-items-center gap-2">
                                                    <ArrowRight size={20} />
                                                    <h5 className="mb-0">Immediate Paths</h5>
                                                </div>
                                            </Card.Header>
                                            <Card.Body>
                                                <ListGroup variant="flush">
                                                    {data.career_prospects.immediate_paths.map((item, index) => (
                                                        <ListGroup.Item key={index} className="border-0 px-0">
                                                            <small className="text-muted">{item}</small>
                                                        </ListGroup.Item>
                                                    ))}
                                                </ListGroup>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col lg={4}>
                                        <Card style={{height : "450px"}} className=" border-info">
                                            <Card.Header className="bg-info text-white">
                                                <div className="d-flex align-items-center gap-2">
                                                    <Award size={20} />
                                                    <h5 className="mb-0">Long-term Careers</h5>
                                                </div>
                                            </Card.Header>
                                            <Card.Body>
                                                <ListGroup variant="flush">
                                                    {data.career_prospects.long_term_careers.map((item, index) => (
                                                        <ListGroup.Item key={index} className="border-0 px-0">
                                                            <small className="text-muted">{item}</small>
                                                        </ListGroup.Item>
                                                    ))}
                                                </ListGroup>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Personality Profile */}
                <Row className="mb-5">
                    <Col>
                        <Card style={{ maxHeight: '600px', width : "100%" }} className="shadow border-0">
                            <Card.Header className="bg-secondary text-white">
                                <div className="d-flex align-items-center gap-3">
                                    <Brain size={24} />
                                    <h3 className="mb-0">Personality Profile</h3>
                                </div>
                            </Card.Header>
                            <Card.Body className="p-4">
                                <Row className="g-4">
                                    <Col lg={6}>
                                        {/* Strengths */}
                                        <Card style={{ maxHeight: '200px', width : "100%" }} className="mb-4 border-warning">
                                            <Card.Header className="bg-warning text-dark">
                                                <div className="d-flex align-items-center gap-2">
                                                    <Star size={20} />
                                                    <h5 className="mb-0">Key Strengths</h5>
                                                </div>
                                            </Card.Header>
                                            <Card.Body>
                                                <Row className="g-2">
                                                    {data.personality_profile.strengths.map((strength, index) => (
                                                        <Col sm={6} key={index}>
                                                            <div className="d-flex align-items-center gap-2 p-2 bg-warning bg-opacity-10 rounded">
                                                                <CheckCircle className="text-warning flex-shrink-0" size={16} />
                                                                <small className="text-muted">{strength}</small>
                                                            </div>
                                                        </Col>
                                                    ))}
                                                </Row>
                                            </Card.Body>
                                        </Card>

                                        {/* Interests */}
                                        <Card  style={{ maxHeight: '250px', width : "100%" }} className="border-danger">
                                            <Card.Header className="bg-danger text-white">
                                                <div className="d-flex align-items-center gap-2">
                                                    <Heart size={20} />
                                                    <h5 className="mb-0">Interests</h5>
                                                </div>
                                            </Card.Header>
                                            <Card.Body>
                                                <div className="d-flex flex-wrap gap-2">
                                                    {data.personality_profile.interests.map((interest, index) => (
                                                        <Badge key={index} bg="danger" className="p-2">
                                                            {interest}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </Card.Body>
                                        </Card>
                                    </Col>

                                    <Col lg={6}>
                                        {/* Learning Style */}
                                        <Card  style={{ maxHeight: '200px', width : "100%" }} className="mb-4 border-success">
                                            <Card.Header className="bg-success text-white">
                                                <div className="d-flex align-items-center gap-2">
                                                    <BookOpen size={20} />
                                                    <h5 className="mb-0">Learning Style</h5>
                                                </div>
                                            </Card.Header>
                                            <Card.Body>
                                                <p className="text-muted mb-0">
                                                    {data.personality_profile.learning_style}
                                                </p>
                                            </Card.Body>
                                        </Card>

                                        {/* Work Values */}
                                        <Card  style={{ maxHeight: '250px', width : "100%" }} className="border-primary">
                                            <Card.Header className="bg-primary text-white">
                                                <div className="d-flex align-items-center gap-2">
                                                    <Users size={20} />
                                                    <h5 className="mb-0">Work Values</h5>
                                                </div>
                                            </Card.Header>
                                            <Card.Body>
                                                <ListGroup variant="flush">
                                                    {data.personality_profile.work_values.map((value, index) => (
                                                        <ListGroup.Item key={index} className="border-0 px-0 d-flex align-items-center gap-2">
                                                            <ArrowRight className="text-primary flex-shrink-0" size={16} />
                                                            <small className="text-muted">{value}</small>
                                                        </ListGroup.Item>
                                                    ))}
                                                </ListGroup>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Guidance Notes */}
                <Row className="mb-5">
                    <Col>
                        <Card  style={{ maxHeight: '750px', width : "100%" }} className="shadow border-0">
                            <Card.Header className="bg-dark text-white">
                                <div className="d-flex align-items-center gap-3">
                                    <Lightbulb size={24} />
                                    <h3 className="mb-0">Guidance & Development</h3>
                                </div>
                            </Card.Header>
                            <Card.Body className="p-4">
                                <Row className="g-4">
                                    <Col lg={6}>
                                        <Alert variant="success" className="h-100">
                                            <Alert.Heading className="h5">
                                                <CheckCircle className="me-2" />
                                                Strengths to Leverage
                                            </Alert.Heading>
                                            <p className="mb-0">{data.guidance_notes.strengths_to_leverage}</p>
                                        </Alert>
                                    </Col>
                                    <Col lg={6}>
                                        <Alert variant="warning" className="h-100">
                                            <Alert.Heading className="h5">
                                                <Target className="me-2" />
                                                Areas for Development
                                            </Alert.Heading>
                                            <p className="mb-0">{data.guidance_notes.areas_for_development}</p>
                                        </Alert>
                                    </Col>
                                </Row>

                                <Row className="g-4 mt-2">
                                    <Col lg={6}>
                                        <Alert variant="info">
                                            <Alert.Heading className="h5">
                                                <ArrowRight className="me-2" />
                                                Recommended Next Steps
                                            </Alert.Heading>
                                            <ListGroup variant="flush">
                                                {data.guidance_notes.next_steps.map((step, index) => (
                                                    <ListGroup.Item key={index} className="border-0 px-0 d-flex align-items-start gap-3">
                                                        <Badge bg="info" className="rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ minWidth: '24px', height: '24px' }}>
                                                            {index + 1}
                                                        </Badge>
                                                        <small className="text-muted">{step}</small>
                                                    </ListGroup.Item>
                                                ))}
                                            </ListGroup>
                                        </Alert>
                                    </Col>
                                    <Col lg={6}>
                                        <Alert variant="secondary ">
                                            <Alert.Heading className="h5">
                                                <Users className="me-2" />
                                                Parent & Teacher Guidance
                                            </Alert.Heading>
                                            <p className="mb-0">{data.guidance_notes.parent_teacher_guidance}</p>
                                        </Alert>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Secondary Options */}
                {data.secondary_options.length > 0 && (
                    <Row className="mb-5">
                        <Col>
                            <Card  style={{ maxHeight: '350px', width : "100%" }} className="shadow border-0">
                                <Card.Header className="bg-secondary text-white">
                                    <div className="d-flex align-items-center gap-3">
                                        <Target size={24} />
                                        <h3 className="mb-0">Alternative Pathways</h3>
                                    </div>
                                </Card.Header>
                                <Card.Body className="p-4">
                                    <Row className="g-4">
                                        {data.secondary_options.map((option, index) => (
                                            <Col lg={6} key={index}>
                                                <Card  style={{ maxHeight: '200px', width : "100%" }} className="h-100 border-secondary">
                                                    <Card.Body>
                                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                                            <h5 className="text-secondary mb-0">{option.pathway}</h5>
                                                            <Badge bg="secondary" className="fs-6">
                                                                {option.score_percentage}%
                                                            </Badge>
                                                        </div>
                                                        <p className="text-muted small mb-0">{option.suitability}</p>
                                                    </Card.Body>
                                                </Card>
                                            </Col>
                                        ))}
                                    </Row>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                )}

                {/* Subject Recommendations */}
                <Row className="mb-5">
                    <Col>
                        <Card  style={{ maxHeight: '440px', width : "100%" }} className="shadow border-0">
                            <Card.Header className="bg-success text-white">
                                <div className="d-flex align-items-center gap-3">
                                    <BookOpen size={24} />
                                    <h3 className="mb-0">Subject Recommendations</h3>
                                </div>
                            </Card.Header>
                            <Card.Body className="p-4">
                                <Row className="g-4">
                                    <Col lg={4}>
                                        <Card className="h-100 border-success">
                                            <Card.Header className="bg-success text-white">
                                                <h5 className="mb-0">Core Subjects</h5>
                                            </Card.Header>
                                            <Card.Body>
                                                <ListGroup variant="flush">
                                                    {data.subject_recommendations.core_subjects.map((subject, index) => (
                                                        <ListGroup.Item key={index} className="border-0 px-0 py-2">
                                                            <Badge bg="success" className="w-100 text-start p-2">
                                                                {subject}
                                                            </Badge>
                                                        </ListGroup.Item>
                                                    ))}
                                                </ListGroup>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col lg={4}>
                                        <Card className="h-100 border-primary">
                                            <Card.Header className="bg-primary text-white">
                                                <h5 className="mb-0">Elective Options</h5>
                                            </Card.Header>
                                            <Card.Body>
                                                <ListGroup variant="flush">
                                                    {data.subject_recommendations.elective_options.map((subject, index) => (
                                                        <ListGroup.Item key={index} className="border-0 px-0 py-2">
                                                            <Badge bg="primary" className="w-100 text-start p-2">
                                                                {subject}
                                                            </Badge>
                                                        </ListGroup.Item>
                                                    ))}
                                                </ListGroup>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col lg={4}>
                                        <Card className="h-100 border-info">
                                            <Card.Header className="bg-info text-white">
                                                <h5 className="mb-0">Skill Development</h5>
                                            </Card.Header>
                                            <Card.Body>
                                                <ListGroup variant="flush">
                                                    {data.subject_recommendations.skill_development.map((skill, index) => (
                                                        <ListGroup.Item key={index} className="border-0 px-0 py-2">
                                                            <Badge bg="info" className="w-100 text-start p-2">
                                                                {skill}
                                                            </Badge>
                                                        </ListGroup.Item>
                                                    ))}
                                                </ListGroup>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
                <div className="d-flex justify-content-center gap-4">
                    <Button onClick={findLearningResources}>{loading ? "Searching..." : "Explore more" }</Button>
                    <Button onClick={()=>navigate("../resources")}>Resources</Button>
                </div>
            </Container>
        </Container>
    );
}







