export interface AIResponse{
    "analysis_type": string,
    "student_responses": string,
    "scores": {
        "science": number,
        "arts": number,
        "commerce": number,
        "technology": number
    },
    "primary_recommendation": {
        "pathway": string,
        "confidence_level": string,
        "score_percentage": number,
        "reasoning": string
    },
    "secondary_options": [
        {
            "pathway": string,
            "score_percentage": number,
            "suitability": string
        }
    ],
    "personality_profile": {
        "strengths": string[],
        "interests": string[],
        "learning_style": string,
        "work_values": string[]
    },
    "subject_recommendations": {
        "core_subjects": string[],
        "elective_options": string[],
        "skill_development": string[]
    },
    "career_prospects": {
        "immediate_paths": string[],
        "higher_education": string[],
        "long_term_careers": string[]
    },
    "guidance_notes": {
        "strengths_to_leverage": string,
        "areas_for_development": string,
        "next_steps": string[],
        "parent_teacher_guidance": string
    }
}