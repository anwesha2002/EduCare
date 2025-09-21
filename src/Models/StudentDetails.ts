export interface userDetails {
    name: string,
    email: string,
    github?: string,
    linkedin: string,
    portfolio?: string,
    targetField: string,
    location: string,
    experience? : string[]

    education: Education[],

    skills: Skill[],

    projects?: Project[],

    achievements?: string[],

    certifications?: Certification[]
};

export interface Education {
    degree: string;
    institution: string;
    graduationDate: string;
    gpa: string;
}

export interface Skill {
    category: string;
    skill_set: string[];
}

export interface Project {
    title: string;
    technologies: string[];
    githubUrl: string;
    description: string;
}

export interface Certification {
    name: string;
    organization: string;
    date: string;
}

export interface Achievements {
    title: string;
    organization: string;
    date: string;
    description: string;
}