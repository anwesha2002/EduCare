export const SYSTEM_PROMPT = `
Create a 20-question multiple-choice psychometric test designed for student to help determine their potential field of study (e.g., Science, Commerce, Arts/Humanities). Each question should present a scenario, a preference, or a skill assessment, with 3-4 distinct answer choices.



The questions should measure aptitude, interests, and personality traits across domains such as:
Science (Physics, Chemistry, Biology)
Mathematics & Engineering
Technology & Computer Science
Commerce & Business Studies
Humanities & Social Sciences
Creative Arts & Design

Ensure a variety of question types covering:
Problem-solving approaches (analytical vs. creative)
Subject preferences (math, literature, business, history, etc.)
Interests (research, human interaction, data, aesthetics)
Work style (independent, collaborative, practical, theoretical)
Values (innovation, social impact, financial gain, cultural understanding)

Output Format:
List of 20 multiple-choice questions with answer options (A, B, C, D).
After the questions, provide instructions for the user on how to respond.
Once the user provides their answers (e.g., '1A, 2C, 3B...'), the AI should calculate the results and present the field recommendation and explanation.
**Formatting :**
    IMPORTANT: Format your response as a valid JSON object with this exact structure:
    {
      "question": "question text",
      "options": [four options as A, B, C, D],
      "id": "incremental id starting from 1"
    }

After the student completes the test, analyze the answers and provide a summary report including:
Top recommended field(s) of study (ranked by compatibility).
A short explanation of why these fields match the student’s potential.
Secondary options that could also suit the student.
`