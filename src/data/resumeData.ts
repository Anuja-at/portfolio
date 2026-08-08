import { PersonalDetails, EducationItem, SkillCategory, CodeSnippet } from '../types';

export const personalData: PersonalDetails = {
  name: "ANUJA JAYAN",
  title: "BTech Information Technology Student",
  email: "anujajayan012@gmail.com",
  phone: "9947968992",
  location: "Irinjalakuda, Thrissur, Kerala",
  address: "VELUTHEDATH HOUSE THUMBOOR PO, IRINJALAKUDA, THRISSUR",
  linkedin: "https://www.linkedin.com/in/anuja-jayan-15a55932a",
  dateOfBirth: "30/01/2007",
  nationality: "Indian",
  place: "Kerala",
  objective: "Motivated and detail-oriented BTech Information Technology student seeking an opportunity to apply my programming skills in C and Python, along with my problem-solving abilities, to contribute to real-world projects. Eager to learn, grow, and gain practical experience in a dynamic and collaborative environment. I seek challenging opportunities where I can fully use my skills for the success of the organization.",
  languages: ["English", "Hindi"],
  interests: [
    "Learning New things",
    "Reading books"
  ],
  activities: [
    "NSS VOLUNTEER for 2years"
  ],
  reference: {
    name: "Sr Josephine",
    title: "Principal",
    organization: "St Mary's GHSS kuzhikkattusserry",
    email: "Principal@ghssgmail.com"
  }
};

export const educationList: EducationItem[] = [
  {
    id: "btech",
    degree: "Pursuing Btech in Information Technology",
    institution: "LBSITW (LBS Institute of Technology for Women)",
    period: "2025 - 2029",
    score: "In Progress",
    details: "Currently pursuing Bachelor of Technology in Information Technology.",
    highlights: [
      "Information Technology coursework",
      "Programming in C and Python"
    ]
  },
  {
    id: "higher-secondary",
    degree: "Higher Secondary Education",
    institution: "St Mary's GHSS kuzhikkattusserry",
    period: "2023 - 2025",
    score: "94%",
    details: "Completed Higher Secondary Education with 94% aggregate marks.",
    highlights: [
      "Secured 94% marks"
    ]
  },
  {
    id: "sslc",
    degree: "SSLC",
    institution: "VIJAYAGIRI PUBLIC SCHOOL",
    period: "2023",
    score: "82%",
    details: "Completed SSLC with 82% aggregate marks.",
    highlights: [
      "Secured 82% marks"
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Technical Skills",
    skills: [
      { name: "C Programming Language", level: 90, description: "Core programming fundamentals, syntax, and logic in C." },
      { name: "Python Programming", level: 88, description: "Scripting, syntax, and problem solving in Python." },
      { name: "Technical & Problem Solving", level: 90, description: "Logical breakdown and structured problem solving." }
    ]
  },
  {
    category: "Soft Skills",
    skills: [
      { name: "Creative Thinking", level: 92, description: "Approaching challenges with innovative thinking." },
      { name: "Communication Skills", level: 88, description: "Effective interpersonal and written communication." },
      { name: "Time Management", level: 90, description: "Prioritizing tasks and managing time efficiently." }
    ]
  }
];

export const codeSnippets: CodeSnippet[] = [
  {
    id: "c-basics",
    language: "c",
    title: "C: Basic Structure & Logic",
    description: "C snippet showcasing standard function structure and calculations.",
    code: `#include <stdio.h>

int main() {
    printf("Anuja Jayan - BTech IT Student\\n");
    printf("Languages: C & Python\\n");
    
    int higherSecondaryMarks = 94;
    int sslcMarks = 82;
    
    printf("Higher Secondary: %d%%\\n", higherSecondaryMarks);
    printf("SSLC: %d%%\\n", sslcMarks);
    
    return 0;
}`,
    output: `Anuja Jayan - BTech IT Student
Languages: C & Python
Higher Secondary: 94%
SSLC: 82%`,
    timeComplexity: "O(1)",
    spaceComplexity: "O(1)"
  },
  {
    id: "python-basics",
    language: "python",
    title: "Python: Basic Scripting & Output",
    description: "Python snippet demonstrating clean code execution.",
    code: `def display_profile():
    name = "Anuja Jayan"
    course = "BTech Information Technology"
    institution = "LBSITW"
    skills = ["C", "Python", "Creative Thinking", "Communication"]
    
    print(f"Name: {name}")
    print(f"Course: {course} at {institution}")
    print(f"Skills: {', '.join(skills)}")

display_profile()`,
    output: `Name: Anuja Jayan
Course: BTech Information Technology at LBSITW
Skills: C, Python, Creative Thinking, Communication`,
    timeComplexity: "O(1)",
    spaceComplexity: "O(1)"
  }
];
