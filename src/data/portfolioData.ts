export type WindowId =
  | "about"
  | "projects"
  | "skills"
  | "credentials"
  | "contact"
  | "resume"
  | "trash";

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  summary: string;
  highlights: string[];
  tech: string[];
  linkLabel?: string;
  linkUrl?: string;
  contextLabel?: string;
  category: "tools" | "fullstack" | "game";
  year: string;
  fileSize: string;
  screenshotUrl?: string;
  screenshotUrls?: string[];
}

export interface PublicationItem {
  id: string;
  title: string;
  venue: string;
  date: string;
  summary: string;
  badgeCode: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  description: string;
  verifyLabel?: string;
  verifyUrl?: string;
  badgeCode: string;
  screenshotUrl?: string;
  screenshotUrls?: string[];
}

export const BOOT_STAGES = [
  { progress: 14, label: "Initializing xnnkvr ROM v1.0..." },
  { progress: 32, label: "Loading About.doc..." },
  { progress: 52, label: "Loading Projects/ (7 items)..." },
  { progress: 70, label: "Mounting Skills_&_Tools.sys..." },
  { progress: 86, label: "Verifying Credentials.cert..." },
  { progress: 96, label: "Mounting Kenn-Xavier-Dabon_Resume.pdf..." },
  { progress: 100, label: "Starting Macintosh Desktop..." },
];

export const PORTFOLIO_DATA = {
  owner: {
    name: "Kenn Xavier Dabon",
    handle: "xnnkvr",
    location: "Cebu City, Philippines",
    systemVersion: "System 1.0 — xnnkvr OS",
    serialNumber: "BUILD 2026.11 // S/N: XNNKVR-443-BSIT",
    degree: "Bachelor of Science in Information Technology",
    expectedGraduation: "May 2027",
    gpa: "4.43 / 5.00",
    university: "Cebu Institute of Technology – University (CIT-U)",
    honors: [
      "CIT-U Parangal 2025 Academic Achiever",
      "CIT-U CCS Dean's Lister",
    ],
    primaryRoles: [
      "Frontend Development",
      "Backend Development",
      "Project Management",
      "Quality Assurance (QA)",
    ],
    aboutParagraphs: [
      {
        heading: "What I Do",
        body: "I’m a dedicated BS Information Technology student (4.43 / 5.00 GPA, expected May 2027) who adapts comfortably to any role a team needs, with a primary focus on Frontend Development, Backend Development, and Project Management. I enjoy building full-stack applications from the ground up, leading collaborative engineering teams, and ensuring software quality through structured QA.",
      },
      {
        heading: "Capstone & Published Research",
        body: "My team and I built and published Ariadne — a student-first Static Application Security Testing (SAST) extension for Visual Studio Code offering diagnostic-only static analysis and AI-assisted explanations for secure coding education, published on the VS Code Marketplace and at The 9th International Conference on Big Data and Education (ICBDE) 2026.",
      },
      {
        heading: "Beyond the Terminal",
        body: "Outside of my studies and software engineering, I love producing music in FL Studio, video editing, and exploring EdTech. I’ve composed original soundtracks for games and learning apps — including Hygin and our DOST NEXT LEVEL game dev entry LIGA — while spending my creative downtime making hip-hop, R&B, and indie tracks.",
      },
    ],
    coreCompetencies: [
      "Full-Stack Application Development",
      "Object-Oriented Programming (OOP)",
      "Software Architecture & Design",
      "Agile Workflows & Cross-Functional Teamwork",
      "Project Management & Technical Documentation",
      "Test Planning & Quality Assurance (QA)",
    ],
    spokenLanguages: ["English (Fluent)", "Filipino (Native)"],
    interests: [
      "Music production in FL Studio",
      "Video Editing",
      "EdTech",
    ],
  },

  skills: {
    languages: [
      { name: "Java", tag: "OOP / Backend" },
      { name: "TypeScript", tag: "Typed Web" },
      { name: "JavaScript", tag: "ES6+ / Web" },
      { name: "Python", tag: "Backend / Scripting" },
      { name: "C", tag: "Systems / Core" },
      { name: "Kotlin", tag: "JVM / Modern" },
      { name: "HTML", tag: "Semantic Markup" },
      { name: "CSS", tag: "Layout & Styling" },
    ],
    frameworks: [
      { name: "Spring Boot", detail: "Enterprise Java REST APIs & Backend Services" },
      { name: "React", detail: "Component-Driven Interactive UIs" },
      { name: "Next.js", detail: "Full-Stack React Framework & SSR" },
      { name: "Django", detail: "Batteries-Included Python Web Framework" },
      { name: "Tailwind CSS", detail: "Utility-First Modern Design Systems" },
      { name: "Framer Motion", detail: "Declarative Motion & Interactive UI Animations" },
    ],
    tools: [
      { name: "Git", category: "Version Control" },
      { name: "Postman", category: "API Testing" },
      { name: "Jira", category: "Agile Project Mgmt" },
      { name: "REST APIs", category: "API Integration" },
      { name: "Supabase", category: "BaaS & Postgres" },
      { name: "FL Studio", category: "Audio & Music Prod" },
    ],
  },

  publications: [
    {
      id: "ariadne-icbde-2026",
      title:
        "Ariadne: Designing and Validating an IDE-Integrated, Diagnostic-Only Static Analysis and AI Explanation Tool for Secure Coding Education",
      venue:
        "The 9th International Conference on Big Data and Education (ICBDE) 2026",
      date: "November 2026",
      summary:
        "Submitted and published research detailing the design and validation of Ariadne, a Visual Studio Code extension providing diagnostic-only static analysis and AI-assisted explanations for secure coding education.",
      badgeCode: "ICBDE-2026",
    },
  ] as PublicationItem[],

  projects: [
    {
      id: "ariadne",
      title: "Ariadne",
      role: "Documentation Lead & Quality Assurance",
      summary:
        "Student-first Static Analysis (SAST) extension for Visual Studio Code providing diagnostic-only static analysis and AI-assisted explanations for secure coding education.",
      highlights: [
        "Lead technical documentation and test planning for a published VS Code Marketplace extension.",
        "Coordinate QA verification cycles and track test cases to validate each release.",
        "Research design and validation published at ICBDE 2026.",
      ],
      tech: ["VS Code Extension", "Static Analysis (SAST)", "TypeScript", "QA & Test Planning"],
      linkLabel: "VS Code Marketplace",
      linkUrl:
        "https://marketplace.visualstudio.com/items?itemName=tallbreadstick.ariadne-extension-vscode",
      contextLabel: "Capstone Project",
      category: "tools",
      year: "Capstone",
      fileSize: "148 KB",
      screenshotUrl: "/project/ariadne-2.jpg",
    },
    {
      id: "quark",
      title: "Quark",
      role: "Frontend Developer",
      summary:
        "STEM education web platform for interactive programming, built with a React & TypeScript client connected to a Spring Boot REST API.",
      highlights: [
        "Built responsive, interactive STEM learning modules in React, TypeScript, and Tailwind CSS.",
        "Connected the UI to a Spring Boot REST API for curriculum delivery and progress tracking.",
        "Focused on clarity and low-friction onboarding for students learning to code.",
      ],
      tech: ["React", "TypeScript", "Tailwind CSS", "Spring Boot REST API"],
      linkLabel: "GitHub Repository",
      linkUrl: "https://github.com/tallbreadstick/quark-webclient",
      contextLabel: "STEM Education Web Platform",
      category: "fullstack",
      year: "Web App",
      fileSize: "164 KB",
      screenshotUrl: "/project/quark.jpg",
    },
    {
      id: "mimala",
      title: "Mimala",
      role: "Project Lead",
      summary:
        "Turn-based 2D fighting game built with pure Java and foundational Object-Oriented Programming (OOP) principles.",
      highlights: [
        "Led project architecture, task delegation, and team delivery of a turn-based 2D Java game.",
        "Designed the combat state machine using encapsulation, inheritance, and polymorphism.",
        "Delivered complete turn-based battle mechanics, character roster, and UI loop.",
      ],
      tech: ["Java", "OOP", "2D Game Dev", "Project Leadership"],
      linkLabel: "GitHub Repository",
      linkUrl: "https://github.com/xennkavier13/MimalaFinal",
      contextLabel: "Java OOP Course Project",
      category: "game",
      year: "Java OOP",
      fileSize: "184 KB",
      screenshotUrl: "/project/mimala.jpg",
    },
    {
      id: "hygin",
      title: "Hygin",
      role: "Frontend Developer & Music Composer",
      summary:
        "Gamified hygiene-education app built in collaboration with a nursing research team to make health education interactive and engaging.",
      highlights: [
        "Built playful, accessible UIs for a nursing research team's gamified hygiene-education app.",
        "Composed and produced the original soundtrack in FL Studio to boost learner engagement.",
        "Combined software engineering with audio design for health education research.",
      ],
      tech: ["Frontend UI", "Gamification", "FL Studio Audio", "Web App"],
      linkLabel: "GitHub Repository",
      linkUrl: "https://github.com/jermochi/Hygin",
      contextLabel: "Nursing Research Collaboration",
      category: "game",
      year: "Research",
      fileSize: "196 KB",
      screenshotUrl: "/project/Hygienix.jpg",
    },
    {
      id: "xnnkvr",
      title: "XNNKVR – Retro Macintosh Portfolio",
      role: "Frontend Developer",
      summary:
        "A retro Mac OS–style interactive desktop portfolio built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.",
      highlights: [
        "Built a retro Mac OS–style portfolio using Next.js, React, TypeScript, and Tailwind CSS.",
        "Engineered draggable desktop windows, CRT effects, and an interactive Web Audio beat sequencer.",
        "Designed responsive pixel-styled interfaces honoring classic Macintosh System 1–6 aesthetics.",
      ],
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      linkLabel: "GitHub Repository",
      linkUrl: "https://github.com/xennkavier13/xnnkvr",
      contextLabel: "Personal Project",
      category: "fullstack",
      year: "Personal",
      fileSize: "176 KB",
    },
    {
      id: "campusguru",
      title: "CampusGuru",
      role: "Full-Stack Developer",
      summary:
        "Campus-exclusive tutor meetup logistics platform connecting students with peer tutors for booking and scheduling.",
      highlights: [
        "Built student-to-tutor booking and scheduling flows using React and a Spring Boot REST API.",
        "Implemented both frontend user interfaces and backend API integrations.",
        "Tailored specifically for university peer-learning communities.",
      ],
      tech: ["React", "Spring Boot", "Full-Stack", "REST API"],
      linkLabel: "GitHub Repository",
      linkUrl: "https://github.com/xennkavier13/IT342-Dabon-CampusGuru",
      contextLabel: "Course Project (IT342)",
      category: "fullstack",
      year: "IT342",
      fileSize: "212 KB",
      screenshotUrl: "/project/campusguru.jpg",
    },
    {
      id: "liga",
      title: "LIGA",
      role: "Music Composer",
      summary:
        "Cross-platform 2.5D game entry for the DOST NEXT LEVEL: Esports Game Dev Challenge 2026 featuring an original dynamic audio score.",
      highlights: [
        "Composed, arranged, and produced an original high-energy soundtrack and dynamic audio score in FL Studio.",
        "Collaborated as part of the team entry for DOST NEXT LEVEL: Esports Game Dev Challenge 2026.",
      ],
      tech: ["FL Studio", "Game Audio", "Soundtrack Composition", "2.5D Game"],
      contextLabel: "Team Entry – DOST NEXT LEVEL: Esports Game Dev Challenge 2026",
      category: "game",
      year: "2026",
      fileSize: "152 KB",
    },
  ] as ProjectItem[],

  credentials: [
    {
      id: "philnits-fe",
      title: "PhilNITS Fundamental IT Engineer (FE) Certification",
      issuer: "Information Technology Professionals Examination Council (ITPEC)",
      category: "International IT Standard Exam",
      description:
        "Passed international IT exam covering algorithms, networks, databases, and cybersecurity.",
      verifyLabel: "View Official List of Passers (PDF)",
      verifyUrl:
        "https://www.itpec.org/statsandresults/all-passers-information/Philippines/2026S_FE.pdf",
      badgeCode: "ITPEC-FE-2026S",
      screenshotUrl: "/credentials/philnits-fe.png",
    },
    {
      id: "ey-gds-hackathon",
      title: "EY GDS ServiceNow Hackathon – Finalist",
      issuer: "EY Global Delivery Services (GDS)",
      category: "National / Industry Hackathon",
      description:
        "Developed and pitched an enterprise ServiceNow workflow solution under tight deadlines.",
      badgeCode: "EY-GDS-FINALIST",
      screenshotUrls: [
        "/credentials/servicenow-finalist.png",
        "/credentials/servicenow-finalist-2.jpg",
      ],
    },
    {
      id: "pitch-perfect-2026",
      title: "Pitch Perfect 2026 — Top 10 Finalist",
      issuer: "Cebu Institute of Technology – University (CIT-U)",
      category: "Top 10 Finalist • Pitch Competition",
      description:
        "Selected among the top 10 finalists out of 28 teams to pitch Ariadne in CIT-U.",
      badgeCode: "PITCH-PERFECT-2026",
      screenshotUrls: [
        "/credentials/pitch-perfect-1.jpg",
        "/credentials/pitch-perfect-2.jpg",
        "/credentials/pitch-perfect-3.jpg",
      ],
    },
    {
      id: "codechum-oop",
      title: "Java Object-Oriented Programming Certification",
      issuer: "CodeChum × CIT-U",
      category: "Technical Programming Certification",
      description:
        "Passed hands-on assessments on inheritance, polymorphism, abstraction, and exceptions.",
      verifyLabel: "Verify Certificate #9912",
      verifyUrl: "https://citu.codechum.com/certificates/9912",
      badgeCode: "CERT-ID-9912",
      screenshotUrl: "/credentials/codechum.jpg",
    },
    {
      id: "aws-genai-foundations",
      title: "AWS Academy Graduate – Generative AI Foundations",
      issuer: "Amazon Web Services Training and Certification",
      category: "Cloud & AI Certification",
      description:
        "Completed AWS training on foundation models, Amazon Bedrock, prompt engineering, and responsible AI.",
      badgeCode: "AWS-GENAI-FOUNDATIONS",
      screenshotUrl:
        "/credentials/aws-academy-graduate-generative-ai-foundations-trai.png",
    },
    {
      id: "aws-cloud-foundations",
      title: "AWS Academy Graduate – Cloud Foundations",
      issuer: "Amazon Web Services Training and Certification",
      category: "Cloud Computing Certification",
      description:
        "Completed AWS training on cloud architecture, core AWS services, security, pricing, and support.",
      badgeCode: "AWS-CLOUD-FOUNDATIONS",
      screenshotUrl:
        "/credentials/aws-academy-graduate-cloud-foundations-training-bad.png",
    },
    {
      id: "citu-parangal-2025",
      title: "CIT-U Parangal 2025 — Academic Achiever",
      issuer: "Cebu Institute of Technology – University",
      category: "University Academic Honor",
      description:
        "Recognized at CIT-U Parangal 2025 as an Academic Achiever and CIT-U CCS Dean's Lister for maintaining an exemplary 4.43 / 5.00 GPA in BS Information Technology.",
      badgeCode: "GPA-4.43/5.00",
      screenshotUrl: "/credentials/parangal-2025.png",
    },
  ] as CredentialItem[],

  contact: {
    github: "https://github.com/xennkavier13",
    githubHandle: "github.com/xennkavier13",
    linkedin: "https://www.linkedin.com/in/kenn-xavier-dabon/",
    linkedinHandle: "linkedin.com/in/kenn-xavier-dabon",
    email: "kennxavier15@gmail.com",
    phone: "+63 976 430 5409",
    resumeUrl: "/Kenn-Xavier-Dabon_Resume.pdf",
    resumeFileName: "Kenn-Xavier-Dabon_Resume.pdf",
  },
};
