import {ATSResumeGenerator} from "../AI_Setup/generateAiResponse.ts";
import React , {useState} from "react";
import type {Certification , Education , Project , Skill , userDetails} from "../Models/StudentDetails.ts";
import {Alert , Badge , Button , Card , Col , Container , Form , Row} from "react-bootstrap";
import {Award , Book , Code , Plus , Settings , User , X} from "lucide-react";

export const ResumeGenerator = () => {
    const [userData, setUserData] = useState<userDetails>({
        name: '', email: '', github: '', linkedin: '', portfolio: '',
        targetField: '', education: [{degree: '', institution: '', graduationDate: '', gpa: ''}], skills: [{ category : '', skill_set : []}], projects: [{ title: '', technologies: [], githubUrl: '', description: '', }], location: '', experience : []
    });
    const [resume, setResume] = useState<any| null>(null);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars,@typescript-eslint/ban-ts-comment
    // @ts-expect-error
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [loading, setLoading] = useState(false);

    const [validated, setValidated] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleInputChange = (field: keyof userDetails, value: string) => {
        setUserData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleEducationChange = (index: number, field: keyof Education, value: string) => {
        const updatedEducation = [...userData.education];
        updatedEducation[index] = { ...updatedEducation[index], [field]: value };
        setUserData(prev => ({ ...prev, education: updatedEducation }));
    };

    const addEducation = () => {
        setUserData(prev => ({
            ...prev,
            education: [...prev.education, { degree: '', institution: '', graduationDate: '', gpa: '' }]
        }));
    };

    const removeEducation = (index: number) => {
        if (userData.education.length > 1) {
            const updatedEducation = userData.education.filter((_, i) => i !== index);
            setUserData(prev => ({ ...prev, education: updatedEducation }));
        }
    };

    // Handle skills changes
    const handleSkillChange = (index: number, field: keyof Skill, value: string | string[] | ',') => {
        const updatedSkills = [...userData.skills];
        updatedSkills[index] = { ...updatedSkills[index], [field]: value };
        setUserData(prev => ({ ...prev, skills: updatedSkills }));
    };

    const handleSkillSetChange = (skillIndex: number, skills: string ) => {


        if(skills === ',') return

        const skillArray = skills.split(',').map(skill => skill.trim())

        // skillArray = skillArray.filter(skill => skill)

        handleSkillChange(skillIndex, 'skill_set', skillArray);
    };

    const addSkill = () => {
        setUserData(prev => ({
            ...prev,
            skills: [...prev.skills, { category: '', skill_set: [] }]
        }));
    };

    const removeSkill = (index: number) => {
        if (userData.skills.length > 1) {
            const updatedSkills = userData.skills.filter((_, i) => i !== index);
            setUserData(prev => ({ ...prev, skills: updatedSkills }));
        }
    };

    // Handle projects changes
    const handleProjectChange = (index: number, field: keyof Project, value: string | string[]) => {
        const updatedProjects = [...(userData.projects || [])];
        updatedProjects[index] = { ...updatedProjects[index], [field]: value };
        setUserData(prev => ({ ...prev, projects: updatedProjects }));
    };

    const handleProjectTechnologies = (projectIndex: number, technologies: string) => {
        if(technologies === ',') return
        const techArray = technologies.split(',').map(tech => tech.trim())
        handleProjectChange(projectIndex, 'technologies', techArray);
    };

    const addProject = () => {
        const newProject: Project = { title: '', technologies: [], githubUrl: '', description: '' };
        setUserData(prev => ({
            ...prev,
            projects: [...(prev.projects || []), newProject]
        }));
    };

    const removeProject = (index: number) => {
        const updatedProjects = (userData.projects || []).filter((_, i) => i !== index);
        setUserData(prev => ({ ...prev, projects: updatedProjects }));
    };

    // Handle achievements changes
    const handleAchievementChange = (index: number, value: string) => {
        const updatedAchievements = [...(userData.achievements || [])];
        updatedAchievements[index] = value;
        setUserData(prev => ({ ...prev, achievements: updatedAchievements }));
    };

    const addAchievement = () => {
        setUserData(prev => ({
            ...prev,
            achievements: [...(prev.achievements || []), '']
        }));
    };

    const removeAchievement = (index: number) => {
        const updatedAchievements = (userData.achievements || []).filter((_, i) => i !== index);
        setUserData(prev => ({ ...prev, achievements: updatedAchievements }));
    };

    // Handle certifications changes
    const handleCertificationChange = (index: number, field: keyof Certification, value: string) => {
        const updatedCertifications = [...(userData.certifications || [])];
        updatedCertifications[index] = { ...updatedCertifications[index], [field]: value };
        setUserData(prev => ({ ...prev, certifications: updatedCertifications }));
    };

    const addCertification = () => {
        const newCertification: Certification = { name: '', organization: '', date: '' };
        setUserData(prev => ({
            ...prev,
            certifications: [...(prev.certifications || []), newCertification]
        }));
    };

    const removeCertification = (index: number) => {
        const updatedCertifications = (userData.certifications || []).filter((_, i) => i !== index);
        setUserData(prev => ({ ...prev, certifications: updatedCertifications }));
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        if (form.checkValidity() === false) {
            event.stopPropagation();
        } else {
            console.log('Form Data:', userData);
            await generateResume()
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 5000);
        }
        setValidated(true);
    };

    const generateResume = async () => {



        if (!userData.name || !userData.email || !userData.targetField) {
            alert('Please fill in required fields');
            return;
        }

        setLoading(true);
        try {
            const generator = new ATSResumeGenerator();
            const result = await generator.generateAndDownloadResume(userData);
            setResume(result);
            alert(`Resume downloaded successfully! ATS Score: ${result.atsScore.predicted_score}/100`);
        } catch (error) {
            console.error('Resume generation failed:', error);
            alert('Failed to generate resume. Please try again.');
        }
        setLoading(false);
    };

    // eslint-disable-next-line @typescript-eslint/no-unused-vars,@typescript-eslint/ban-ts-comment
    // @ts-expect-error
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const previewResume = async () => {
        if (!userData.name || !userData.email) {
            alert('Please fill in required fields');
            return;
        }

        setLoading(true);
        try {
            const generator = new ATSResumeGenerator();
            await generator.previewResume(userData);
        } catch (error) {
            console.error('Resume preview failed:', error);
            alert('Failed to preview resume. Please try again.');
        }
        setLoading(false);
    };

    console.log(resume)

    const ATSScoreDisplay = ({ score } : {score : any}) => (
        <div className="ats-score">
            <h3>ATS Score: {score.predicted_score}/100</h3>
            {/*<div className="score-breakdown">*/}
            {/*    {Object.entries(score.score_breakdown).map(([category, points]) => (*/}
            {/*        <div key={category} className="score-item">*/}
            {/*            <span>{category.replace(/_/g, ' ')}: {points}/20</span>*/}
            {/*        </div>*/}
            {/*    ))}*/}
            {/*</div>*/}
            <div className="strengths">
                <h4>Strengths:</h4>
                <ul>
                    {score.strengths.map((strength : any, index : number) =>
                        <li key={index}>{strength}</li>
                    )}
                </ul>
            </div>
            <div className="improvements">
                <h4>Areas for Improvement:</h4>
                <ul>
                    {score.improvement_areas.map((area : any, index : number) =>
                        <li key={index}>{area}</li>
                    )}
                </ul>
            </div>
        </div>
    );

    return (
        <div className="resume-generator">
            <h2>ATS-Optimized Resume Generator</h2>

            {!resume ? (
                <Container className="py-5">
                    <div className="mb-4 text-center">
                        <h1 className="display-5 fw-bold text-primary mb-2">Professional Profile Form</h1>
                        <p className="lead text-muted">Complete your professional information</p>
                    </div>

                    {showSuccess && (
                        <Alert variant="success" className="mb-4">
                            <strong>Success!</strong> Your profile has been saved successfully.
                        </Alert>
                    )}

                    <Form noValidate validated={validated} onSubmit={handleSubmit}>
                        {/* Basic Information */}
                        <Card className="mb-4 shadow-sm">
                            <Card.Header className="bg-primary text-white">
                                <h4 className="mb-0 d-flex align-items-center">
                                    <User className="me-2" size={20} />
                                    Basic Information
                                </h4>
                            </Card.Header>
                            <Card.Body>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Full Name *</Form.Label>
                                            <Form.Control
                                                type="text"
                                                value={userData.name}
                                                onChange={(e) => handleInputChange('name', e.target.value)}
                                                required
                                                placeholder="Enter your full name"
                                            />
                                            <Form.Control.Feedback type="invalid">
                                                Please provide a valid name.
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Email Address *</Form.Label>
                                            <Form.Control
                                                type="email"
                                                value={userData.email}
                                                onChange={(e) => handleInputChange('email', e.target.value)}
                                                required
                                                placeholder="your.email@example.com"
                                            />
                                            <Form.Control.Feedback type="invalid">
                                                Please provide a valid email.
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col md={4}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>GitHub Profile</Form.Label>
                                            <Form.Control
                                                type="url"
                                                value={userData.github || ''}
                                                onChange={(e) => handleInputChange('github', e.target.value)}
                                                placeholder="https://github.com/username"
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={4}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>LinkedIn Profile *</Form.Label>
                                            <Form.Control
                                                type="url"
                                                value={userData.linkedin}
                                                onChange={(e) => handleInputChange('linkedin', e.target.value)}
                                                required
                                                placeholder="https://linkedin.com/in/username"
                                            />
                                            <Form.Control.Feedback type="invalid">
                                                Please provide a valid LinkedIn URL.
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                    </Col>
                                    <Col md={4}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Portfolio Website</Form.Label>
                                            <Form.Control
                                                type="url"
                                                value={userData.portfolio || ''}
                                                onChange={(e) => handleInputChange('portfolio', e.target.value)}
                                                placeholder="https://yourportfolio.com"
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Target Field *</Form.Label>
                                            <Form.Control
                                                type="text"
                                                value={userData.targetField}
                                                onChange={(e) => handleInputChange('targetField', e.target.value)}
                                                required
                                                placeholder="e.g., Frontend Development, Data Science"
                                            />
                                            <Form.Control.Feedback type="invalid">
                                                Please specify your target field.
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Location *</Form.Label>
                                            <Form.Control
                                                type="text"
                                                value={userData.location}
                                                onChange={(e) => handleInputChange('location', e.target.value)}
                                                required
                                                placeholder="City, Country"
                                            />
                                            <Form.Control.Feedback type="invalid">
                                                Please provide your location.
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>

                        {/* Education */}
                        <Card className="mb-4 shadow-sm">
                            <Card.Header className="bg-success text-white d-flex justify-content-between align-items-center">
                                <h4 className="mb-0 d-flex align-items-center">
                                    <Book className="me-2" size={20} />
                                    Education
                                </h4>
                                <Button variant="light" size="sm" onClick={addEducation}>
                                    <Plus size={16} className="me-1" />
                                    Add Education
                                </Button>
                            </Card.Header>
                            <Card.Body>
                                {userData.education.map((edu, index) => (
                                    <div key={index} className="border rounded p-3 mb-3 position-relative">
                                        {userData.education.length > 1 && (
                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                className="position-absolute top-0 end-0 mt-2 me-2"
                                                onClick={() => removeEducation(index)}
                                            >
                                                <X size={16} />
                                            </Button>
                                        )}
                                        <Row>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Degree *</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        value={edu.degree}
                                                        onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                                                        required
                                                        placeholder="e.g., Bachelor of Computer Science"
                                                    />
                                                    <Form.Control.Feedback type="invalid">
                                                        Please provide the degree name.
                                                    </Form.Control.Feedback>
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Institution *</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        value={edu.institution}
                                                        onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                                                        required
                                                        placeholder="University/College name"
                                                    />
                                                    <Form.Control.Feedback type="invalid">
                                                        Please provide the institution name.
                                                    </Form.Control.Feedback>
                                                </Form.Group>
                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Graduation Date *</Form.Label>
                                                    <Form.Control
                                                        type="date"
                                                        value={edu.graduationDate}
                                                        onChange={(e) => handleEducationChange(index, 'graduationDate', e.target.value)}
                                                        required
                                                    />
                                                    <Form.Control.Feedback type="invalid">
                                                        Please provide the graduation date.
                                                    </Form.Control.Feedback>
                                                </Form.Group>
                                            </Col>
                                            <Col md={6}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>GPA *</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        value={edu.gpa}
                                                        onChange={(e) => handleEducationChange(index, 'gpa', e.target.value)}
                                                        required
                                                        placeholder="e.g., 3.8/4.0"
                                                    />
                                                    <Form.Control.Feedback type="invalid">
                                                        Please provide your GPA.
                                                    </Form.Control.Feedback>
                                                </Form.Group>
                                            </Col>
                                        </Row>
                                    </div>
                                ))}
                            </Card.Body>
                        </Card>

                        {/* Skills */}
                        <Card className="mb-4 shadow-sm">
                            <Card.Header className="bg-info text-white d-flex justify-content-between align-items-center">
                                <h4 className="mb-0 d-flex align-items-center">
                                    <Settings className="me-2" size={20} />
                                    Skills
                                </h4>
                                <Button variant="light" size="sm" onClick={addSkill}>
                                    <Plus size={16} className="me-1" />
                                    Add Skill Category
                                </Button>
                            </Card.Header>
                            <Card.Body>
                                {userData.skills.map((skill, index) => (
                                    <div key={index} className="border rounded p-3 mb-3 position-relative">
                                        {userData.skills.length > 1 && (
                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                className="position-absolute top-0 end-0 mt-2 me-2"
                                                onClick={() => removeSkill(index)}
                                            >
                                                <X size={16} />
                                            </Button>
                                        )}
                                        <Row>
                                            <Col md={4}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Category *</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        value={skill.category}
                                                        onChange={(e) => handleSkillChange(index, 'category', e.target.value)}
                                                        required
                                                        placeholder="e.g., Programming Languages"
                                                    />
                                                    <Form.Control.Feedback type="invalid">
                                                        Please provide a skill category.
                                                    </Form.Control.Feedback>
                                                </Form.Group>
                                            </Col>
                                            <Col md={8}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label>Skills *</Form.Label>
                                                    <Form.Control
                                                        type="text"
                                                        value={skill.skill_set.join(', ')}
                                                        onChange={(e) => handleSkillSetChange(index, e.target.value)}
                                                        required
                                                        placeholder="JavaScript, Python, React (comma-separated)"
                                                    />
                                                    <Form.Text className="text-muted">
                                                        Enter skills separated by commas
                                                    </Form.Text>
                                                    <div className="mt-2">
                                                        {skill.skill_set.map((s, i) => (
                                                            <Badge key={i} bg="secondary" className="me-1 mb-1">
                                                                {s}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                    <Form.Control.Feedback type="invalid">
                                                        Please provide at least one skill.
                                                    </Form.Control.Feedback>
                                                </Form.Group>
                                            </Col>
                                        </Row>
                                    </div>
                                ))}
                            </Card.Body>
                        </Card>

                        {/* Projects */}
                        <Card className="mb-4 shadow-sm">
                            <Card.Header className="bg-warning text-dark d-flex justify-content-between align-items-center">
                                <h4 className="mb-0 d-flex align-items-center">
                                    <Code className="me-2" size={20} />
                                    Projects (Optional)
                                </h4>
                                <Button variant="dark" size="sm" onClick={addProject}>
                                    <Plus size={16} className="me-1" />
                                    Add Project
                                </Button>
                            </Card.Header>
                            <Card.Body>
                                {userData.projects && userData.projects.length > 0 ? (
                                    userData.projects.map((project, index) => (
                                        <div key={index} className="border rounded p-3 mb-3 position-relative">
                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                className="position-absolute top-0 end-0 mt-2 me-2"
                                                onClick={() => removeProject(index)}
                                            >
                                                <X size={16} />
                                            </Button>
                                            <Row>
                                                <Col md={6}>
                                                    <Form.Group className="mb-3">
                                                        <Form.Label>Project Title</Form.Label>
                                                        <Form.Control
                                                            type="text"
                                                            value={project.title}
                                                            onChange={(e) => handleProjectChange(index, 'title', e.target.value)}
                                                            placeholder="e.g., E-commerce Website"
                                                        />
                                                    </Form.Group>
                                                </Col>
                                                <Col md={6}>
                                                    <Form.Group className="mb-3">
                                                        <Form.Label>GitHub URL</Form.Label>
                                                        <Form.Control
                                                            type="url"
                                                            value={project.githubUrl}
                                                            onChange={(e) => handleProjectChange(index, 'githubUrl', e.target.value)}
                                                            placeholder="https://github.com/username/project"
                                                        />
                                                    </Form.Group>
                                                </Col>
                                            </Row>
                                            <Row>
                                                <Col md={6}>
                                                    <Form.Group className="mb-3">
                                                        <Form.Label>Technologies</Form.Label>
                                                        <Form.Control
                                                            type="text"
                                                            value={project.technologies.join(', ')}
                                                            onChange={(e) => handleProjectTechnologies(index, e.target.value)}
                                                            placeholder="React, Node.js, MongoDB (comma-separated)"
                                                        />
                                                        <Form.Text className="text-muted">
                                                            Enter technologies separated by commas
                                                        </Form.Text>
                                                        <div className="mt-2">
                                                            {project.technologies.map((tech, i) => (
                                                                <Badge key={i} bg="primary" className="me-1 mb-1">
                                                                    {tech}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </Form.Group>
                                                </Col>
                                                <Col md={6}>
                                                    <Form.Group className="mb-3">
                                                        <Form.Label>Description</Form.Label>
                                                        <Form.Control
                                                            as="textarea"
                                                            rows={3}
                                                            value={project.description}
                                                            onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
                                                            placeholder="Brief description of the project..."
                                                        />
                                                    </Form.Group>
                                                </Col>
                                            </Row>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-muted text-center py-3">No projects added yet. Click "Add Project" to get started.</p>
                                )}
                            </Card.Body>
                        </Card>

                        {/* Achievements */}
                        <Card className="mb-4 shadow-sm">
                            <Card.Header className="bg-secondary text-white d-flex justify-content-between align-items-center">
                                <h4 className="mb-0 d-flex align-items-center">
                                    <Award className="me-2" size={20} />
                                    Achievements (Optional)
                                </h4>
                                <Button variant="light" size="sm" onClick={addAchievement}>
                                    <Plus size={16} className="me-1" />
                                    Add Achievement
                                </Button>
                            </Card.Header>
                            <Card.Body>
                                {userData.achievements && userData.achievements.length > 0 ? (
                                    userData.achievements.map((achievement, index) => (
                                        <div key={index} className="d-flex align-items-center mb-3">
                                            <Form.Control
                                                type="text"
                                                value={achievement}
                                                onChange={(e) => handleAchievementChange(index, e.target.value)}
                                                placeholder="e.g., Won first place in coding competition"
                                                className="me-2"
                                            />
                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                onClick={() => removeAchievement(index)}
                                            >
                                                <X size={16} />
                                            </Button>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-muted text-center py-3">No achievements added yet. Click "Add Achievement" to get started.</p>
                                )}
                            </Card.Body>
                        </Card>

                        {/* Certifications */}
                        <Card className="mb-4 shadow-sm">
                            <Card.Header className="bg-dark text-white d-flex justify-content-between align-items-center">
                                <h4 className="mb-0 d-flex align-items-center">
                                    <Award className="me-2" size={20} />
                                    Certifications (Optional)
                                </h4>
                                <Button variant="light" size="sm" onClick={addCertification}>
                                    <Plus size={16} className="me-1" />
                                    Add Certification
                                </Button>
                            </Card.Header>
                            <Card.Body>
                                {userData.certifications && userData.certifications.length > 0 ? (
                                    userData.certifications.map((cert, index) => (
                                        <div key={index} className="border rounded p-3 mb-3 position-relative">
                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                className="position-absolute top-0 end-0 mt-2 me-2"
                                                onClick={() => removeCertification(index)}
                                            >
                                                <X size={16} />
                                            </Button>
                                            <Row>
                                                <Col md={4}>
                                                    <Form.Group className="mb-3">
                                                        <Form.Label>Certification Name</Form.Label>
                                                        <Form.Control
                                                            type="text"
                                                            value={cert.name}
                                                            onChange={(e) => handleCertificationChange(index, 'name', e.target.value)}
                                                            placeholder="e.g., AWS Developer Associate"
                                                        />
                                                    </Form.Group>
                                                </Col>
                                                <Col md={4}>
                                                    <Form.Group className="mb-3">
                                                        <Form.Label>Organization</Form.Label>
                                                        <Form.Control
                                                            type="text"
                                                            value={cert.organization}
                                                            onChange={(e) => handleCertificationChange(index, 'organization', e.target.value)}
                                                            placeholder="e.g., Amazon Web Services"
                                                        />
                                                    </Form.Group>
                                                </Col>
                                                <Col md={4}>
                                                    <Form.Group className="mb-3">
                                                        <Form.Label>Date Obtained</Form.Label>
                                                        <Form.Control
                                                            type="date"
                                                            value={cert.date}
                                                            onChange={(e) => handleCertificationChange(index, 'date', e.target.value)}
                                                        />
                                                    </Form.Group>
                                                </Col>
                                            </Row>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-muted text-center py-3">No certifications added yet. Click "Add Certification" to get started.</p>
                                )}
                            </Card.Body>
                        </Card>

                        {/* Submit Button */}
                        <div className="text-center">
                            <Button type="submit" variant="primary" size="lg" className="px-5">
                                Create Resume
                            </Button>
                        </div>
                    </Form>
                </Container>
            ) : (

                <div className="resume-result">
                    <ATSScoreDisplay score={resume.ats_score} />

                    <div className="resume-preview">
                        <h3>{resume.resume_content.header.name}</h3>
                        <p>{resume.resume_content.professional_summary.content}</p>

                        <div className="download-options">
                            <button onClick={() => console.log(resume)}>
                                Download Resume Data
                            </button>
                            <button onClick={() => setResume(null)}>
                                Generate New Resume
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};