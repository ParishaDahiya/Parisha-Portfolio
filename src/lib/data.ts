export const GITHUB_URL = "https://github.com/ParishaDahiya";

export const personalInfo = {
  name: "Parisha",
  title: "Computer Science Engineering Student",
  batch: "2027",
  intro:
    "Computer Science Engineering student passionate about building AI-powered solutions, modern web applications, and scalable software systems.",
  email: "parishadahiya2005@gmail.com",
  phone: "+91-9817282255",
  linkedin: "https://linkedin.com/in/parisha-dahiya-7b185328a",
  github: GITHUB_URL,
  profileImage: "/assets/profile-photo.png",
  resumeUrl: "/assets/Parisha_CV.pdf",
};

export const rotatingTitles = [
  "Software Developer",
  "AI Enthusiast",
  "Full Stack Developer",
  "Cloud Computing Learner",
];

export const education = [
  {
    degree: "Bachelor of Engineering",
    institution: "Computer Science Engineering",
    period: "Expected 2027",
    cgpa: "7.89",
  },
  {
    degree: "Intermediate (CBSE)",
    institution: "Senior Secondary",
    period: "Completed",
    cgpa: "8.35",
  },
  {
    degree: "Matriculation (CBSE)",
    institution: "Secondary School",
    period: "Completed",
    cgpa: "9.51",
  },
];

export const stats = [
  { label: "Projects", type: "counter" as const, value: 3, suffix: "+" },
  { label: "Technologies", type: "counter" as const, value: 10, suffix: "+" },
  { label: "Hackathons", type: "text" as const, display: "Participant" },
  { label: "Cloud", type: "text" as const, display: "Certified" },
];

export const skillCategories = [
  {
    name: "Programming Languages",
    skills: ["Java", "C++", "Python", "SQL", "JavaScript"],
  },
  {
    name: "Frontend",
    skills: ["HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "REST APIs"],
  },
  {
    name: "Cloud & AI",
    skills: ["AWS", "Generative AI", "NLP", "Computer Vision"],
  },
  {
    name: "Tools",
    skills: ["Git", "GitHub", "VS Code", "XAMPP", "Google Colab"],
  },
];

export const projects = [
  {
    id: "aicademy",
    title: "AI Chatbot for College Assistance (AiCademy)",
    description:
      "Built an AI chatbot using Python, Flask, NLP, SQLite, and REST APIs to automate college assistance and improve student query resolution.",
    tech: ["Python", "Flask", "NLP", "SQLite", "REST APIs", "Git"],
    image: "/assets/projects/aicademy.svg",
    github: GITHUB_URL,
    demo: "#",
    theme: "ai",
  },
  {
    id: "sign-language",
    title: "Real-Time Multilingual Sign Language Interpreter & Sentiment Analyzer",
    description:
      "Developed an Indian Sign Language interpreter using MediaPipe and OpenCV integrated with sentiment analysis and multilingual transcription.",
    tech: ["Python", "OpenCV", "MediaPipe", "NLP", "LSTM", "Transformers"],
    image: "/assets/projects/sign-language.svg",
    github: GITHUB_URL,
    demo: "#",
    theme: "vision",
  },
  {
    id: "haryana-unveiled",
    title: "Haryana Unveiled",
    description:
      "Responsive informational website built using HTML, CSS, and JavaScript with structured navigation and optimized user experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/assets/projects/haryana.svg",
    github: GITHUB_URL,
    demo: "#",
    theme: "web",
  },
];

export const experience = [
  {
    role: "Frontend Developer Intern",
    company: "VProTech Digital Mohali",
    period: "May 2025 – July 2025",
    achievements: [
      "Frontend development using HTML, CSS, JavaScript",
      "REST API integration",
      "Backend debugging",
      "Git version control",
      "Bug fixing",
      "Responsive design",
    ],
  },
];

export const certifications = [
  {
    title: "Elite + Silver Certified in Cloud Computing",
    issuer: "Cloud Computing Program",
    icon: "cloud",
  },
  {
    title: "AWS Cloud Technical Essentials",
    issuer: "Amazon Web Services",
    icon: "aws",
  },
];

export const achievements = [
  {
    title: "Robomania Hackathon",
    subtitle: "3rd Round Qualifier",
    description:
      "Developed a bilingual AI accessibility platform with sentiment analysis.",
    icon: "trophy",
  },
  {
    title: "Project Leadership",
    subtitle: "AI-Driven Projects",
    description:
      "Managed AI-driven projects integrating NLP and Computer Vision modules.",
    icon: "leadership",
  },
  {
    title: "LinkedIn Learning Journey",
    subtitle: "Knowledge Sharing",
    description:
      "Regularly share coding insights and technical learnings.",
    icon: "linkedin",
  },
];

export const techJourney = [
  {
    year: "2024",
    title: "Started Development Journey",
    description: "Began exploring web development and programming fundamentals.",
  },
  {
    year: "2025",
    title: "Frontend Internship + Web Development Projects",
    description:
      "Interned at VProTech Digital and built full-stack web applications.",
  },
  {
    year: "2026",
    title: "AI & Computer Vision Projects",
    description:
      "Developed AI chatbots, sign language interpreters, and NLP solutions.",
  },
  {
    year: "2027",
    title: "Software Engineering Career Goal",
    description:
      "Targeting software engineering roles in AI, full stack, and cloud.",
  },
];

export const currentFocus = [
  {
    title: "Java DSA",
    description: "Strengthening data structures and algorithms in Java.",
    progress: 75,
  },
  {
    title: "Full Stack Development",
    description: "Building modern web apps with React and Node.js.",
    progress: 80,
  },
  {
    title: "AWS Cloud",
    description: "Deepening cloud architecture and deployment skills.",
    progress: 65,
  },
  {
    title: "AI & NLP",
    description: "Exploring generative AI, NLP, and computer vision.",
    progress: 70,
  },
  {
    title: "Placement Preparation",
    description: "Interview prep, system design, and coding practice.",
    progress: 60,
  },
];

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const githubStats = {
  username: "ParishaDahiya",
  languages: [
    { name: "Python", percentage: 42 },
    { name: "JavaScript", percentage: 28 },
    { name: "Java", percentage: 18 },
    { name: "HTML/CSS", percentage: 12 },
  ],
  stats: {
    repos: 12,
    stars: 8,
    followers: 15,
    contributions: 156,
  },
};

export const leetcodeStats = {
  solved: 87,
  easy: 45,
  medium: 35,
  hard: 7,
  ranking: "Top 15%",
};
