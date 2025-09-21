// export enum path{
//     "Science" = 1,
//     "Arts" = 2,
//     "Commerce" = 3,
//     "Technology" = 4,
//     "Mixed/Interdisciplinary" = 5
// }

export type path = {
    "science" : number,
    "arts" : number,
    "commerce" : number,
    "technology" : number,
    // Mixed_Interdisciplinary = "Mixed/Interdisciplinary"
}

export interface Test{
    "test_type": string,
    "target_age": string,
    "total_questions": number,
    "time_estimate": string,
    "instructions": string,
    "questions": [
        {
            "id": number,
            "category": string,
            "question_text": string,
            "options": {
                "A": string,
                "B": string,
                "C": string,
                "D": string
            },
            "scoring_key": {
                "science": {"A": 3, "B": 1, "C": 0, "D": 2},
                "arts": {"A": 0, "B": 3, "C": 2, "D": 1},
                "commerce": {"A": 2, "B": 0, "C": 3, "D": 1},
                "technology": {"A": 1, "B": 2, "C": 0, "D": 3}
            }
        }
    ],
    "scoring_system": {
        "description": string,
        "pathways": ["Science", "Arts", "Commerce", "Technology", "Mixed/Interdisciplinary"]
    }
}