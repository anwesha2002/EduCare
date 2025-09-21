import { GoogleGenerativeAI} from '@google/generative-ai';
import {SYSTEM_PROMPT_FOR_EDUCATION , SYSTEM_PROMPT_RESOURCES} from "../Constants/prompt.ts";
import type {path , Test} from "../Models/test.ts";
import type {StudentResponses} from "../Models/StudentResponses.ts";
import jsPDF from "jspdf";
import type {userDetails} from "../Models/StudentDetails.ts";

export class PsychometricTestGenerator {

    private genAI = new GoogleGenerativeAI(import.meta.env.VITE_GOOGLE_API);
    private model = this.genAI.getGenerativeModel({
        model: "gemini-2.5-pro" // Use the Pro model for best results
    });


    // System prompt for psychometric test generation
//      getSystemPrompt() {
//         return `You are an expert psychometric test designer with advanced knowledge in:
// - Classical Test Theory and Item Response Theory
// - Personality assessment frameworks (Big Five, DISC, MBTI)
// - Cognitive ability and aptitude testing
// - Psychometric validation and reliability principles
// - Statistical analysis of test items
//
// Guidelines for test creation:
// 1. Ensure construct validity - items must measure what they claim to measure
// 2. Use clear, unambiguous language appropriate for target population
// 3. Include both positively and negatively worded items for reliability
// 4. Maintain appropriate difficulty distribution
// 5. Avoid cultural bias and leading questions
// 6. Follow APA Standards for Educational and Psychological Testing
// 7. Provide scoring rubrics and interpretation guidelines
//
// Generate items in JSON format with:
// - item_id: unique identifier
// - question: the test item text
// - options: response choices (if applicable)
// - construct: psychological construct being measured
// - reverse_coded: boolean indicating if item is reverse scored
// - difficulty_level: estimated difficulty (1-5 scale)
// - rationale: brief explanation of item purpose`;
//     }

    async generateCareerTest() {

    const prompt = `Generate a comprehensive career guidance psychometric test for 15-16 year old students following the specified format. Create exactly 20 MCQ questions that will help determine the best educational pathway (Science, Arts, Commerce, Technology, etc.).
    
    Ensure questions cover:
    - Cognitive abilities and problem-solving approaches
    - Interest in different subject areas
    - Learning style preferences  
    - Personality traits relevant to career success
    - Values and motivations

    Return as valid JSON following the exact structure specified.`


        try {
            const result = await this.model.generateContent(`${SYSTEM_PROMPT_FOR_EDUCATION}\n\n${prompt}`);
            const response = result.response;
            return this.parseResponse(response.text());
        } catch (error) {
            console.error('Error generating career test:', error);
            throw error;
        }
    }

    // analyse response
    async analyzeResponses(studentResponses : StudentResponses[], testData : Test | null) {
        const systemPrompt = SYSTEM_PROMPT_FOR_EDUCATION;

        const prompt = `Analyze the following student responses and provide comprehensive career pathway recommendations:

        Test Questions: ${JSON.stringify(testData, null, 2)}
        
        Student Responses: ${JSON.stringify(studentResponses, null, 2)}
        
        Provide detailed analysis following the career pathway analysis format with scores, recommendations, and guidance.`;

        try {
            const result = await this.model.generateContent(`${systemPrompt}\n\n${prompt}`);
            const response = result.response;
            console.log(response.text())
            return this.parseResponse(response.text().substring(response.text().indexOf("`")));
        } catch (error) {
            console.error('Error analyzing responses:', error);
            throw error;
        }
    }

    // Generate custom psychometric test
    parseResponse(responseText : string) {
        try {
            const cleanedText = responseText
                .replace(/```json/g, '')
                .replace(/```/g, '')
                .trim();
            return JSON.parse(cleanedText);
        } catch (error) {
            console.error('Error parsing response:', error);
            return { error: 'Failed to parse response', raw_response: responseText };
        }
    }

    // Validate and analyze existing test items
    calculatePathwayScores(responses : StudentResponses[], testData : Test) {
        const scores : path = {
            science: 0,
            arts: 0,
            commerce: 0,
            technology: 0
        };

        responses.forEach((response, index) => {
            const question = testData.questions[index];
            const selectedOption  = response.answer;
            const scoring = question.scoring_key;

            (Object.keys(scoring) as (keyof typeof scores)[]).forEach((pathway : keyof  typeof scores)=> {
                if (scores[pathway] !== undefined) {
                    scores[pathway] += scoring[pathway][selectedOption] || 0;
                }
            });
        });

        return scores;
    }


    // Handle API errors with retry logic
    // async callWithRetry(apiCall, maxRetries = 3) {
    //     for (let i = 0; i < maxRetries; i++) {
    //         try {
    //             return await apiCall();
    //         } catch (error) {
    //             console.warn(`Attempt ${i + 1} failed:`, error.message);
    //
    //             if (error.message.includes('503') && i < maxRetries - 1) {
    //                 // Wait with exponential backoff for 503 errors
    //                 const waitTime = Math.pow(2, i) * 1000;
    //                 await new Promise(resolve => setTimeout(resolve, waitTime));
    //                 continue;
    //             }
    //
    //             if (i === maxRetries - 1) {
    //                 throw error; // Throw on final attempt
    //             }
    //         }
    //     }
    // }
}


// export async function generateAiResponse(contents : string) : Promise<Test[] | null>  {
//
//     console.log(contents)
//
//     // Check if the Google API key is available
//     if(!import.meta.env.VITE_GOOGLE_API) return null
//
//     // Configure the client
//     const ai = new GoogleGenAI({apiKey : import.meta.env.VITE_GOOGLE_API})
//
//
//
//     // Configure generation settings
//     const config = {
//         thinkingConfig: {
//             thinkingBudget: -1,
//         },
//         // responseMimeType: "application/json" ,
//         systemInstruction : [
//             {
//                 role: "system",
//                 text: SYSTEM_PROMPT
//             }
//         ]
//     };
//
//     const contnetns = [
//         {
//             role: "user",
//             text: `create a psychometric test for this ${ contents } age group and provide the answer in json format`
//         }
//     ]
//
//     try {
//
//         const models = ["gemini-1.5-flash", "gemini-2.5-flash", "Gemini 1.5 Pro" , "gemini-3.0-pro", "gemini-3.5-pro", "gemini-4.0-pro"]
//
//         const response = await ai.models.generateContent({
//             model: "gemini-1.5-flash",
//             contents: contnetns,
//             config
//             // groundingTools: [groundingTool],
//             // maxOutputTokens: 1000,
//         });
//
//         console.log(response.text)
//
//         if(!response.text) return null
//
//         const responseText = JSON.parse(response.text.substring(response.text.indexOf("["),response.text.lastIndexOf("]")+1));
//
//         console.log(responseText);
//
//         return responseText as Test[]
//
//     }catch (err : any) {
//         return err.name
//     }
//
//     // Make the request
//
// }


export async function runCareerGuidanceTest() {

    const generator = new PsychometricTestGenerator();

    try {
        // Step 1: Generate the test
        console.log('Generating career guidance test...');
        const testData = await generator.generateCareerTest();
        console.log('Test generated successfully');

        // Step 2: Simulate student responses (in real app, this comes from UI)
        const studentResponses : StudentResponses[]  = [
            { questionId: 1, answer: 'A' },
            { questionId: 2, answer: 'B' },
            // ... 20 responses total
        ];

        // Step 3: Analyze responses and get recommendations
        console.log('Analyzing student responses...');
        const analysis = await generator.analyzeResponses(studentResponses, testData);

        console.log('Career Recommendation:', analysis.primary_recommendation);
        console.log('Student Strengths:', analysis.personality_profile.strengths);
        console.log('Recommended Subjects:', analysis.subject_recommendations);

        return {
            test: testData,
            analysis: analysis
        };

    } catch (error) {
        console.error('Test generation failed:', error);
    }
}


export class WebResourcesFinder {
    private genAI = new GoogleGenerativeAI(import.meta.env.VITE_GOOGLE_API);
    private model = this.genAI.getGenerativeModel({
        model: "gemini-2.5-flash"
    });

    // Main method to find resources based on keyword
    async findResources(keyword : string) {

        console.log(keyword)

        const systemPrompt = SYSTEM_PROMPT_RESOURCES;

        const prompt = `Find the top 3 Google resources and top 3 YouTube resources for the keyword: "${keyword}"

        Requirements:
        - Google resources should have excellent SEO, high domain authority, and comprehensive content
        - YouTube resources should have high views (100K+), good engagement, and reputable creators (10K+ subscribers)
        - Ensure all resources are practical, up-to-date, and directly relevant to "${keyword}"
        - Include accurate URLs, descriptions, and quality metrics
        
        Return the results as a valid JSON object following the exact structure specified in the system prompt.`;

        try {
            const result = await this.model.generateContent(`${systemPrompt}\n\n${prompt}`);
            const response = await result.response;
            return this.parseResponse(response.text());
        } catch (error) {
            console.error('Error finding resources:', error);
            throw this.handleError(error);
        }
    }

    // Find resources for multiple keywords (batch processing)
    async findMultipleResources(keywords : string[]) {

        console.log(keywords)

        const results : { [key: string ]: any | 'error' | 'search_keyword'  } = {};

        for (const keyword of keywords) {
            try {
                console.log(`Finding resources for: ${keyword}`);
                results[keyword] = await this.findResources(keyword);

                // Add delay to respect API limits
                await this.delay(1000);
            } catch (error : any) {
                console.error(`Failed to find resources for ${keyword}:`, error);
                results[keyword] = {
                    error: error.message,
                    search_keyword: keyword,
                    // fallback_suggestions: this.getFallbackSuggestions(keyword)
                };
            }
        }

        return results;
    }

    // Validate and filter resources based on quality criteria
    async validateResources(resourceData: any) {
        const validationPrompt = `Validate the following resource data for quality and accuracy:

    Resource Data: ${JSON.stringify(resourceData, null, 2)}
    
    Check for:
    1. URL validity and accessibility
    2. Content relevance to the search keyword
    3. Quality of descriptions and metrics
    4. Proper JSON structure
    
    Return validated data with any corrections or quality flags.`;

        try {
            const result = await this.model.generateContent(validationPrompt);
            const response = await result.response;
            return this.parseResponse(response.text());
        } catch (error) {
            console.error('Error validating resources:', error);
            return resourceData; // Return original if validation fails
        }
    }

    // Get system prompt
    getSystemPrompt() {
        return `[Your complete system prompt from the web scraping resources artifact above]`;
    }

    // Parse JSON response with error handling
    parseResponse(responseText : string) {
        try {
            const cleanedText = responseText
                .replace(/```json/g, '')
                .replace(/```/g, '')
                .trim();

            const parsed = JSON.parse(cleanedText);

            // Validate required structure
            if (!parsed.google_resources || !parsed.youtube_resources) {
                throw new Error('Invalid response structure - missing required resource arrays');
            }

            return parsed;
        } catch (error) {
            console.error('Error parsing response:', error);
            return {
                error: 'Failed to parse response',
                raw_response: responseText,
                search_keyword: 'unknown'
            };
        }
    }

    // Enhanced error handling with retry logic
    async findResourcesWithRetry(keyword : string, maxRetries = 3) {
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                console.log(`Attempt ${attempt} for keyword: ${keyword}`);
                const result = await this.findResources(keyword);

                // Validate that we got good results
                if (this.validateResult(result)) {
                    return result;
                } else {
                    throw new Error('Invalid or incomplete results');
                }

            } catch (error : any) {
                console.warn(`Attempt ${attempt} failed:`, error.message);

                if (error.message.includes('503') && attempt < maxRetries) {
                    // Wait with exponential backoff for 503 errors
                    const waitTime = Math.pow(2, attempt - 1) * 1000;
                    console.log(`Waiting ${waitTime}ms before retry...`);
                    await this.delay(waitTime);
                    continue;
                }

                if (attempt === maxRetries) {
                    throw new Error(`Failed after ${maxRetries} attempts: ${error.message}`);
                }
            }
        }
    }

    // Validate result completeness
    validateResult(result : any) {
        return (
            result &&
            result.google_resources &&
            result.youtube_resources &&
            result.google_resources.length === 3 &&
            result.youtube_resources.length === 3 &&
            !result.error
        );
    }

    // Handle different types of API errors
    handleError(error : any) {
        if (error.message.includes('503')) {
            return new Error('Service temporarily unavailable. Please try again in a moment.');
        } else if (error.message.includes('quota')) {
            return new Error('API quota exceeded. Please try again later.');
        } else if (error.message.includes('invalid')) {
            return new Error('Invalid request. Please check your search keyword.');
        } else {
            return new Error(`Resource finding failed: ${error.message}`);
        }
    }

    // Get fallback suggestions for failed searches
    getFallbackSuggestions(keyword : string) {
        const suggestions = {
            'programming': ['coding tutorials', 'software development', 'programming languages'],
            'web development': ['frontend development', 'backend development', 'full stack'],
            'machine learning': ['AI tutorials', 'data science', 'deep learning'],
            'digital marketing': ['SEO', 'social media marketing', 'content marketing']
        };

        const lowerKeyword = keyword.toLowerCase();
        for (const [key, values] of Object.entries(suggestions)) {
            if (lowerKeyword.includes(key)) {
                return values;
            }
        }

        return [`${keyword} tutorial`, `learn ${keyword}`, `${keyword} guide`];
    }

    // Utility function for delays
    delay(ms : number) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Extract just the URLs for quick access
    // extractUrls(resourceData) {
    //     const urls = {
    //         google: [],
    //         youtube: []
    //     };
    //
    //     if (resourceData.google_resources) {
    //         urls.google = resourceData.google_resources.map((resource : any) => resource.url);
    //     }
    //
    //     if (resourceData.youtube_resources) {
    //         urls.youtube = resourceData.youtube_resources.map((resource: any) => resource.url);
    //     }
    //
    //     return urls;
    // }

    // Filter resources by content type
    // filterByContentType(resourceData, contentType) {
    //     const filtered = {...resourceData};
    //
    //     if (filtered.google_resources) {
    //         filtered.google_resources = filtered.google_resources.filter(
    //             resource => resource.content_type.toLowerCase().includes(contentType.toLowerCase())
    //         );
    //     }
    //
    //     return filtered;
    // }
}

// Usage Examples
// eslint-disable-next-line @typescript-eslint/no-unused-vars,@typescript-eslint/ban-ts-comment
// @ts-expect-error
// eslint-disable-next-line @typescript-eslint/no-unused-vars
async function findLearningResources() {
    const finder = new WebResourcesFinder();

    try {
        // Example 1: Single keyword search
        console.log('Finding resources for React...');
        const reactResources = await finder.findResourcesWithRetry('React JavaScript');

        console.log('Google Resources:', reactResources.google_resources.length);
        console.log('YouTube Resources:', reactResources.youtube_resources.length);
        console.log('Learning Path:', reactResources.learning_path_suggestion);

        // Example 2: Multiple keywords
        const keywords = ['Python programming', 'Machine Learning', 'Web Development'];
        console.log('Finding resources for multiple topics...');
        const multipleResources = await finder.findMultipleResources(keywords);

        Object.keys(multipleResources).forEach(keyword => {
            const data = multipleResources[keyword];
            if (!data.error) {
                console.log(`${keyword}: Found ${data.google_resources?.length || 0} Google + ${data.youtube_resources?.length || 0} YouTube resources`);
            } else {
                console.log(`${keyword}: Error - ${data.error}`);
            }
        });

        return reactResources;

    } catch (error) {
        console.error('Resource finding failed:', error);
    }
}

export class ATSResumeGenerator {


    private genAI = new GoogleGenerativeAI(import.meta.env.VITE_GOOGLE_API);
    private model = this.genAI.getGenerativeModel({
        model: "gemini-2.5-pro"
    });

    // Main method to generate ATS-optimized resume
    async generateResume(userdata : userDetails) {
        const systemPrompt = this.getSystemPrompt();

        const prompt = `Generate a professional, ATS-optimized resume targeting 90+ ATS score using the following user information:

    Personal Information:
    - Name: ${userdata.name}
    - Email: ${userdata.email}
    - GitHub: ${userdata.github || 'Not provided'}
    - LinkedIn: ${userdata.linkedin || 'Not provided'}
    - Portfolio: ${userdata.portfolio || 'Not provided'}
    - Location: ${userdata.location || 'Not provided'}
    
    Education:
    ${JSON.stringify(userdata.education, null, 2)}
    
    Skills:
    ${JSON.stringify(userdata.skills, null, 2)}
    
    Projects:
    ${JSON.stringify(userdata.projects, null, 2)}
    
    Experience:
    ${userdata.experience ? JSON.stringify(userdata.experience, null, 2) : 'No professional experience (Student/Entry-level)'}
    
    Certifications:
    ${userdata.certifications ? JSON.stringify(userdata.certifications, null, 2) : 'None provided'}
    
    Achievements:
    ${userdata.achievements ? JSON.stringify(userdata.achievements, null, 2) : 'None provided'}
    
    Target Field: ${userdata.targetField}

    Requirements:
    1. Create an ATS-optimized resume with 90+ score
    2. Include relevant keywords for ${userdata.targetField}
    3. Quantify achievements and impacts wherever possible
    4. Use professional formatting and standard section headers
    5. Optimize content for both ATS parsing and human readability
    6. Provide detailed ATS score breakdown and improvement suggestions

    Return as valid JSON following the exact structure specified in the system prompt.`;

        try {
            const result = await this.model.generateContent(`${systemPrompt}\n\n${prompt}`);
            const response = await result.response;
            return this.parseResponse(response.text());
        } catch (error) {
            console.error('Error generating resume:', error);
            throw error;
        }
    }

    // Analyze and improve existing resume for better ATS score
    async optimizeExistingResume(resumeText : string, targetField : string) {
        const prompt = `Analyze and optimize the following resume to achieve 90+ ATS score for ${targetField} field:

    Current Resume:
    ${resumeText}

    Target Field: ${targetField}

    Provide:
    1. Current ATS score estimate
    2. Detailed improvement recommendations
    3. Keyword optimization suggestions
    4. Formatting improvements needed
    5. Content enhancement recommendations
    6. Optimized version of key sections

    Return analysis in JSON format with score breakdown and specific recommendations.`;

        try {
            const result = await this.model.generateContent(prompt);
            const response =  result.response;
            console.log(response.text())
            return this.parseResponse(response.text().substring(response.text().indexOf('`')));
        } catch (error) {
            console.error('Error optimizing resume:', error);
            throw error;
        }
    }

    // Generate multiple resume variations for different roles
    async generateResumePDF(resumeData : any , options : {
        format : string,
        margin : number,
        fontSize : {
        name: number,
        section: number,
        content: number,
        small: number
    },
    colors : {
        primary: string,
        secondary: string,
        accent: string
    },
    fonts : {
        primary: string,
        secondary: string
    }
} = { format : '',
        margin : 0,
        fontSize : {
            name: 0,
            section: 0,
            content: 0,
            small: 0
        },
        colors : {
            primary: '#',
            secondary: '',
            accent: ''
        },
        fonts : {
            primary: '',
            secondary: ''
        } }) {
        const {
            format = 'a4',
            margin = 20,
            fontSize = {
                name: 18,
                section: 14,
                content: 11,
                small: 9
            },
            colors = {
                primary: '#2c3e50',
                secondary: '#34495e',
                accent: '#3498db'
            },
            // fonts = {
            //     primary: 'helvetica',
            //     secondary: 'helvetica'
            // }
        } = options;

        // Create new PDF document
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: format
        });

        const pageWidth = pdf.internal.pageSize.width;
        const pageHeight = pdf.internal.pageSize.height;
        let yPosition = margin;

        // Helper functions
        const addText = (text : any, x : any, y : any, options : any = {}) => {
            const {
                fontSize: textSize = fontSize.content,
                // fontStyle = 'normal',
                color = colors.primary,
                align = 'left',
                maxWidth = pageWidth - 2 * margin
            } = options;

            pdf.setFontSize(textSize);
            // pdf.setFont(fonts.primary, fontStyle);

            // Convert hex color to RGB
            const r = parseInt(color.slice(1, 3), 16);
            const g = parseInt(color.slice(3, 5), 16);
            const b = parseInt(color.slice(5, 7), 16);
            pdf.setTextColor(r, g, b);

            if (align === 'center') {
                pdf.text(text, pageWidth / 2, y, { align: 'center' });
            } else if (align === 'right') {
                pdf.text(text, pageWidth - margin, y, { align: 'right' });
            } else {
                // Handle text wrapping for long content
                const lines = pdf.splitTextToSize(text, maxWidth);
                pdf.text(lines, x, y);
                return lines.length * (textSize * 0.35); // Return height used
            }
            return textSize * 0.35;
        };

        const addLine = (y : any, color = colors.secondary) => {
            const r = parseInt(color.slice(1, 3), 16);
            const g = parseInt(color.slice(3, 5), 16);
            const b = parseInt(color.slice(5, 7), 16);
            pdf.setDrawColor(r, g, b);
            pdf.line(margin, y, pageWidth - margin, y);
        };

        const checkPageBreak = (requiredSpace : any) => {
            if (yPosition + requiredSpace > pageHeight - margin) {
                pdf.addPage();
                yPosition = margin;
                return true;
            }
            return false;
        };

        try {
            const content = resumeData.resumeContent;

            console.log(content)

            // Header Section
            checkPageBreak(40);

            // Name (Large, centered)
            const nameHeight = addText(content.header.name, 0, yPosition, {
                fontSize: fontSize.name,
                fontStyle: 'bold',
                color: colors.primary,
                align: 'center'
            });
            yPosition += nameHeight + 3;

            // Contact Information (Centered, smaller)
            const contactInfo = [
                content.header.email,
                content.header.phone,
                content.header.location
            ].filter(Boolean).join(' | ');

            if (contactInfo) {
                const contactHeight = addText(contactInfo, 0, yPosition, {
                    fontSize: fontSize.small,
                    align: 'center',
                    color: colors.secondary
                });
                yPosition += contactHeight + 2;
            }

            // Professional Links
            const links = [
                content.header.linkedin && `LinkedIn: ${content.header.linkedin}`,
                content.header.github && `GitHub: ${content.header.github}`,
                content.header.portfolio && `Portfolio: ${content.header.portfolio}`
            ].filter(Boolean);

            if (links.length > 0) {
                const linksText = links.join(' | ');
                const linksHeight = addText(linksText, 0, yPosition, {
                    fontSize: fontSize.small,
                    align: 'center',
                    color: colors.accent
                });
                yPosition += linksHeight + 5;
            }

            // Horizontal line after header
            addLine(yPosition);
            yPosition += 8;

            // Professional Summary
            if (content.professional_summary?.content) {
                checkPageBreak(25);

                const summaryHeight = addText('PROFESSIONAL SUMMARY', margin, yPosition, {
                    fontSize: fontSize.section,
                    fontStyle: 'bold',
                    color: colors.primary
                });
                yPosition += summaryHeight + 3;

                const summaryContentHeight = addText(content.professional_summary.content, margin, yPosition, {
                    fontSize: fontSize.content,
                    color: colors.secondary
                });
                yPosition += summaryContentHeight + 8;
            }

            // Technical Skills
            if (content.technical_skills) {
                checkPageBreak(30);

                const skillsHeight = addText('TECHNICAL SKILLS', margin, yPosition, {
                    fontSize: fontSize.section,
                    fontStyle: 'bold',
                    color: colors.primary
                });
                yPosition += skillsHeight + 3;

                // Object.entries(content.technical_skills).forEach(([category, skills]) => {
                //     if (skills && skills.length > 0) {
                //         checkPageBreak(15);
                //
                //         const categoryName = category.replace(/_/g, ' ').toUpperCase();
                //         const skillsText = `${categoryName}: ${skills.join(', ')}`;
                //
                //         const skillHeight = addText(skillsText, margin, yPosition, {
                //             fontSize: fontSize.content,
                //             color: colors.secondary
                //         });
                //         yPosition += skillHeight + 2;
                //     }
                // });
                yPosition += 5;
            }

            // Education
            if (content.education && content.education.length > 0) {
                checkPageBreak(30);

                const educationHeight = addText('EDUCATION', margin, yPosition, {
                    fontSize: fontSize.section,
                    fontStyle: 'bold',
                    color: colors.primary
                });
                yPosition += educationHeight + 3;

                content.education.forEach((edu : any) => {
                    checkPageBreak(20);

                    // Degree and Institution
                    const degreeHeight = addText(edu.degree, margin, yPosition, {
                        fontSize: fontSize.content,
                        fontStyle: 'bold',
                        color: colors.primary
                    });
                    yPosition += degreeHeight + 1;

                    // Institution and Date
                    const institutionText = `${edu.institution}${edu.graduation_date ? ` | ${edu.graduation_date}` : ''}`;
                    const institutionHeight = addText(institutionText, margin, yPosition, {
                        fontSize: fontSize.content,
                        color: colors.secondary
                    });
                    yPosition += institutionHeight + 1;

                    // GPA if available
                    if (edu.gpa) {
                        const gpaHeight = addText(`GPA: ${edu.gpa}`, margin, yPosition, {
                            fontSize: fontSize.content,
                            color: colors.secondary
                        });
                        yPosition += gpaHeight + 1;
                    }

                    // Relevant Coursework
                    if (edu.relevant_coursework && edu.relevant_coursework.length > 0) {
                        const courseworkHeight = addText(`Relevant Coursework: ${edu.relevant_coursework.join(', ')}`, margin, yPosition, {
                            fontSize: fontSize.small,
                            color: colors.secondary
                        });
                        yPosition += courseworkHeight + 1;
                    }

                    yPosition += 3;
                });
                yPosition += 5;
            }

            // Projects
            if (content.projects && content.projects.length > 0) {
                checkPageBreak(40);

                const projectsHeight = addText('PROJECTS', margin, yPosition, {
                    fontSize: fontSize.section,
                    fontStyle: 'bold',
                    color: colors.primary
                });
                yPosition += projectsHeight + 3;

                content.projects.forEach((project : any) => {
                    checkPageBreak(25);

                    // Project Title and Technologies
                    const titleText = `${project.title} | ${project.technologies.join(', ')}`;
                    const titleHeight = addText(titleText, margin, yPosition, {
                        fontSize: fontSize.content,
                        fontStyle: 'bold',
                        color: colors.primary
                    });
                    yPosition += titleHeight + 1;

                    // GitHub URL
                    if (project.github_url) {
                        const urlHeight = addText(project.github_url, margin, yPosition, {
                            fontSize: fontSize.small,
                            color: colors.accent
                        });
                        yPosition += urlHeight + 1;
                    }

                    // Description
                    if (project.description) {
                        const descHeight = addText(project.description, margin, yPosition, {
                            fontSize: fontSize.content,
                            color: colors.secondary
                        });
                        yPosition += descHeight + 1;
                    }

                    // Key Achievements (bullet points)
                    if (project.key_achievements && project.key_achievements.length > 0) {
                        project.key_achievements.forEach((achievement : any) => {
                            checkPageBreak(10);
                            const bulletHeight = addText(`• ${achievement}`, margin + 5, yPosition, {
                                fontSize: fontSize.content,
                                color: colors.secondary
                            });
                            yPosition += bulletHeight + 1;
                        });
                    }

                    yPosition += 4;
                });
                yPosition += 5;
            }

            // Experience
            if (content.experience && content.experience.length > 0) {
                checkPageBreak(40);

                const experienceHeight = addText('PROFESSIONAL EXPERIENCE', margin, yPosition, {
                    fontSize: fontSize.section,
                    fontStyle: 'bold',
                    color: colors.primary
                });
                yPosition += experienceHeight + 3;

                content.experience.forEach((exp : any) => {
                    checkPageBreak(30);

                    // Position and Company
                    const positionHeight = addText(`${exp.position} | ${exp.company}`, margin, yPosition, {
                        fontSize: fontSize.content,
                        fontStyle: 'bold',
                        color: colors.primary
                    });
                    yPosition += positionHeight + 1;

                    // Duration and Location
                    const durationText = `${exp.duration}${exp.location ? ` | ${exp.location}` : ''}`;
                    const durationHeight = addText(durationText, margin, yPosition, {
                        fontSize: fontSize.content,
                        color: colors.secondary
                    });
                    yPosition += durationHeight + 2;

                    // Responsibilities
                    if (exp.responsibilities && exp.responsibilities.length > 0) {
                        exp.responsibilities.forEach((resp : any) => {
                            checkPageBreak(10);
                            const respHeight = addText(`• ${resp}`, margin + 5, yPosition, {
                                fontSize: fontSize.content,
                                color: colors.secondary
                            });
                            yPosition += respHeight + 1;
                        });
                    }

                    yPosition += 4;
                });
                yPosition += 5;
            }

            // Certifications
            if (content.certifications && content.certifications.length > 0) {
                checkPageBreak(30);

                const certificationsHeight = addText('CERTIFICATIONS', margin, yPosition, {
                    fontSize: fontSize.section,
                    fontStyle: 'bold',
                    color: colors.primary
                });
                yPosition += certificationsHeight + 3;

                content.certifications.forEach((cert : any) => {
                    checkPageBreak(10);

                    const certText = `${cert.name} | ${cert.issuing_organization}${cert.date_obtained ? ` | ${cert.date_obtained}` : ''}`;
                    const certHeight = addText(certText, margin, yPosition, {
                        fontSize: fontSize.content,
                        color: colors.secondary
                    });
                    yPosition += certHeight + 2;
                });
                yPosition += 5;
            }

            // Achievements
            if (content.achievements && content.achievements.length > 0) {
                checkPageBreak(30);

                const achievementsHeight = addText('ACHIEVEMENTS', margin, yPosition, {
                    fontSize: fontSize.section,
                    fontStyle: 'bold',
                    color: colors.primary
                });
                yPosition += achievementsHeight + 3;

                content.achievements.forEach((achievement : any) => {
                    checkPageBreak(10);

                    const achievementText = `${achievement.title} | ${achievement.organization}${achievement.date ? ` | ${achievement.date}` : ''}`;
                    const achievementHeight = addText(achievementText, margin, yPosition, {
                        fontSize: fontSize.content,
                        color: colors.secondary
                    });
                    yPosition += achievementHeight + 1;

                    if (achievement.description) {
                        const descHeight = addText(achievement.description, margin + 5, yPosition, {
                            fontSize: fontSize.small,
                            color: colors.secondary
                        });
                        yPosition += descHeight + 2;
                    }
                });
            }

            return pdf;

        } catch (error : any) {
            console.error('Error generating PDF:', error);
            throw new Error(`PDF generation failed: ${error.message}`);
        }
    }

    // Generate and download resume PDF

    // Generate and download resume PDF
    async generateAndDownloadResume(userdata : userDetails, filename = null) {
        try {
            // Step 1: Generate resume data
            console.log('Generating resume content...');
            const resumeData = await this.generateResume(userdata);

            console.log(resumeData)

            if (resumeData.error) {
                throw new Error(resumeData.error);
            }

            // Step 2: Create PDF
            console.log('Creating PDF document...');
            const pdf = await this.generateResumePDF(resumeData);

            // Step 3: Generate filename
            const defaultFilename = `${userdata.name.replace(/\s+/g, '_')}_Resume_${new Date().toISOString().split('T')[0]}.pdf`;
            const finalFilename = filename || defaultFilename;

            // Step 4: Download PDF
            pdf.save(finalFilename);

            console.log(`Resume downloaded as: ${finalFilename}`);
            return {
                success: true,
                filename: finalFilename,
                atsScore: resumeData.ats_score,
                resumeData: resumeData
            };

        } catch (error) {
            console.error('Resume generation and download failed:', error);
            throw error;
        }
    }

    // Preview PDF in browser (opens in new tab)
    async previewResume(userdata : userDetails) {
        try {
            const resumeData = await this.generateResume(userdata);
            const pdf = await this.generateResumePDF(resumeData);

            const pdfBlob = pdf.output('blob');
            const pdfUrl = URL.createObjectURL(pdfBlob);

            window.open(pdfUrl, '_blank');

            return {
                success: true,
                previewUrl: pdfUrl,
                atsScore: resumeData.ats_score
            };
        } catch (error) {
            console.error('Resume preview failed:', error);
            throw error;
        }
    }

    // Generate PDF blob for further processing
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    async generatePDFBlob(userdata) {
        try {
            const resumeData = await this.generateResume(userdata);
            const pdf = await this.generateResumePDF(resumeData);

            return {
                blob: pdf.output('blob'),
                resumeData: resumeData
            };
        } catch (error) {
            console.error('PDF blob generation failed:', error);
            throw error;
        }
    }

    // Get system prompt (same as before)
    getSystemPrompt() {
        return `[Your complete ATS resume generator system prompt from previous artifact]`;
    }

    // Parse response
    parseResponse(responseText : string) {
        try {
            const cleanedText = responseText
                .replace(/```json/g, '')
                .replace(/```/g, '')
                .trim();

            return JSON.parse(cleanedText);
        } catch (error) {
            console.error('Error parsing response:', error);
            return { error: 'Failed to parse resume response' };
        }
    }
}

