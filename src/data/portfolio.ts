import { PortfolioData } from "@/types/portfolio";

/**
 * Centralized Portfolio Data Configuration
 * ----------------------------------------
 * Update your personal links, projects, experience, and skills here.
 * All resume details for Kalikiri Divya Sree have been pre-populated.
 */
export const portfolioData: PortfolioData = {
  personal: {
    name: "Kalikiri Divya Sree",
    shortName: "Divya Sree",
    initials: "KDS",
    title: "Full Stack & Machine Learning Developer",
    roles: [
      "Full Stack Developer",
      "Machine Learning Engineer",
      "Python & SQL Specialist",
      "Computer Vision Explorer",
    ],
    availability: "Open to Software & ML Roles · B.Tech '26",
    location: "Bengaluru, India",
    email: "kdivyasree2004@gmail.com",
    phone: "+91 6305733586",
    avatar: "/images/profile-avatar.svg",
    summary:
      "Motivated Computer Science undergraduate (CGPA 8.29) applying Python, SQL, Machine Learning, and modern web engineering to build reliable, data-driven solutions for real-world problems.",
    about: {
      introduction:
        "I am Kalikiri Divya Sree, a Computer Science and Engineering undergraduate at GITAM University, Bengaluru, with hands-on experience in Machine Learning, Python, SQL, and modern full-stack web development.",
      background:
        "Backed by a strong academic foundation (CGPA 8.29) and practical industry training as a Machine Learning Intern at Plasmid Innovation, I bridge analytical modeling with clean, user-focused software interfaces.",
      interests:
        "My core technical interests span supervised Machine Learning, Computer Vision & document retrieval systems, relational database architecture (MySQL/DBMS), and crafting responsive Next.js web applications.",
      approach:
        "I approach real-world engineering challenges through structured problem decomposition—starting with rigorous data preprocessing and model validation, then wrapping insights in intuitive, maintainable interfaces.",
      softSkills: [
        "Creative Thinking",
        "Adaptability",
        "Persistence",
        "Problem Solving",
        "Time Management",
      ],
      stats: [
        {
          label: "B.Tech CSE CGPA",
          value: "8.29",
          detail: "GITAM University, Bengaluru (2022–2026)",
        },
        {
          label: "ML Internship",
          value: "Plasmid",
          detail: "Supervised Learning & Data Pipelines",
        },
        {
          label: "Core AI/ML Projects",
          value: "2+ Flagship",
          detail: "Fraud Detection & Script Retrieval",
        },
        {
          label: "Verified Certs",
          value: "2",
          detail: "Infosys Springboard & Coursera",
        },
      ],
    },
    social: {
      // TODO: Replace with your exact GitHub & LinkedIn profile URLs
      github: "https://github.com/kalikiri-divya-sree",
      linkedin: "https://www.linkedin.com/in/kalikiri-divya-sree",
      email: "mailto:kdivyasree2004@gmail.com",
    },
  },

  skillCategories: [
    {
      id: "languages",
      title: "Programming Languages",
      subtitle: "Core scripting, querying, and modern web languages",
      accent: "cyan",
      skills: [
        { name: "Python", level: "Core Proficiency", isCoreResume: true },
        { name: "SQL", level: "Core Proficiency", isCoreResume: true },
        { name: "TypeScript", level: "Web Development" },
        { name: "JavaScript (ES6+)", level: "Web Development" },
        { name: "HTML5 & CSS3", level: "Web Markup" },
      ],
    },
    {
      id: "frontend",
      title: "Frontend Development",
      subtitle: "Responsive, animated, and accessible user interfaces",
      accent: "indigo",
      skills: [
        { name: "React.js", level: "Component Architecture" },
        { name: "Next.js (App Router)", level: "Full-Stack React" },
        { name: "Tailwind CSS", level: "Design Systems" },
        { name: "Framer Motion", level: "UI Interactions" },
        { name: "Responsive UI/UX", level: "Mobile-First Design" },
      ],
    },
    {
      id: "backend",
      title: "Backend & ML Engineering",
      subtitle: "Supervised learning models, retrieval pipelines, and APIs",
      accent: "emerald",
      skills: [
        {
          name: "Machine Learning Fundamentals",
          level: "Supervised Learning",
          isCoreResume: true,
        },
        {
          name: "Data Preprocessing & Evaluation",
          level: "Model Validation",
          isCoreResume: true,
        },
        {
          name: "Image Processing & PHOC",
          level: "Computer Vision",
          isCoreResume: true,
        },
        { name: "RESTful API Design", level: "Next.js / Python APIs" },
        { name: "Node.js Runtime", level: "Server Scripting" },
      ],
    },
    {
      id: "databases",
      title: "Databases",
      subtitle: "Relational modeling, querying, and data integrity",
      accent: "amber",
      skills: [
        { name: "MySQL", level: "Relational DB", isCoreResume: true },
        { name: "SQL Query Optimization", level: "Analytics & Joins", isCoreResume: true },
        { name: "DBMS Concepts", level: "Normalization & ACID", isCoreResume: true },
        { name: "Relational Schema Design", level: "Data Modeling" },
      ],
    },
    {
      id: "tools",
      title: "Tools & Technologies",
      subtitle: "Workflow, modeling, version control, and cloud deployment",
      accent: "sky",
      skills: [
        {
          name: "Scikit-learn & NumPy",
          level: "Classification & Vectors",
          isCoreResume: true,
        },
        { name: "Git & GitHub", level: "Version Control" },
        { name: "VS Code & Jupyter", level: "Development IDE" },
        { name: "EmailJS", level: "Client Mail Integration" },
        { name: "Vercel", level: "CI/CD & Hosting" },
      ],
    },
  ],

  experiences: [
    {
      id: "plasmid-innovation",
      company: "Plasmid Innovation",
      designation: "Machine Learning Intern",
      duration: "May 2025 – July 2025",
      location: "Remote / India",
      type: "Internship",
      responsibilities: [
        "Mastered foundational Machine Learning principles and applied supervised learning algorithms to structured datasets.",
        "Performed end-to-end data preprocessing, feature cleaning, and exploratory analysis to improve input data quality.",
        "Conducted systematic model training and evaluation using precision, recall, and accuracy benchmarks.",
        "Documented reproducible Python experiments and collaborated on real-world analytical problem solving.",
      ],
      technologies: [
        "Python",
        "Machine Learning",
        "Supervised Learning",
        "Data Preprocessing",
        "Model Evaluation",
      ],
    },
    {
      id: "academic-fullstack-ml",
      company: "GITAM University — Academic & Independent Projects",
      designation: "Full Stack & ML Project Developer",
      duration: "2023 – Present",
      location: "Bengaluru, India",
      type: "Editable Placeholder / Academic",
      isPlaceholder: true,
      responsibilities: [
        "Designed and implemented applied AI projects spanning fraud classification and handwritten word image retrieval.",
        "Architected relational database schemas in MySQL and wrote analytical SQL queries for structured data workflows.",
        "Built responsive, accessible frontend interfaces using React, Next.js, TypeScript, and Tailwind CSS.",
        "Update this entry in src/data/portfolio.ts as you complete additional internships or full-time engineering roles.",
      ],
      technologies: [
        "Python",
        "SQL",
        "MySQL",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
      ],
    },
  ],

  projects: [
    {
      id: "online-payment-fraud-detection",
      title: "Online Payment Fraud Detection Using Machine Learning",
      tagline: "Supervised classification pipeline for real-time transaction safety",
      description:
        "An end-to-end machine learning fraud detection system engineered to identify fraudulent online payment transactions by analyzing behavioral patterns in historical payment datasets.",
      highlights: [
        "Evaluated multiple supervised learning classifiers including Logistic Regression, Decision Trees, and Random Forest.",
        "Handled feature preprocessing and class-pattern analysis on historical payment records to distinguish legitimate vs. fraudulent activity.",
        "Compared model precision and recall trade-offs to minimize false negatives in financial risk scoring.",
      ],
      technologies: [
        "Python",
        "Machine Learning",
        "Logistic Regression",
        "Decision Trees",
        "Random Forest",
      ],
      image: "/images/project-fraud-detection.svg",
      githubUrl:
        "https://github.com/kalikiri-divya-sree/online-payment-fraud-detection",
      category: "Machine Learning · FinTech Security",
      featured: true,
    },
    {
      id: "ai-english-script-retrieval",
      title: "AI-Based English Script Retrieval Using Word Image Matching",
      tagline: "PHOC vector & cosine similarity engine for handwritten documents",
      description:
        "An intelligent handwritten word image retrieval pipeline leveraging Pyramidal Histogram of Characters (PHOC) feature vectors and cosine similarity for accurate document search.",
      highlights: [
        "Applied targeted image preprocessing techniques to normalize handwritten English script word crops.",
        "Generated PHOC vector representations to capture spatial character distributions across word images.",
        "Implemented cosine similarity ranking to support both Query-by-Word and Query-by-Image document retrieval.",
      ],
      technologies: [
        "Python",
        "Image Processing",
        "PHOC Vectors",
        "Cosine Similarity",
        "Computer Vision",
      ],
      image: "/images/project-script-retrieval.svg",
      githubUrl:
        "https://github.com/kalikiri-divya-sree/ai-english-script-retrieval",
      category: "Computer Vision · Information Retrieval",
      featured: true,
    },
    {
      id: "sql-ml-insights-workbench",
      title: "InsightPulse — Full Stack SQL & ML Analytics Dashboard",
      tagline: "Editable sample full-stack web app uniting Next.js, MySQL & ML insights",
      description:
        "A responsive full-stack analytics web application template demonstrating interactive data tables, SQL query summaries, and ML classification monitoring built with Next.js and TypeScript.",
      highlights: [
        "Built modular, reusable React UI components with smooth Framer Motion transitions and dark glassmorphic styling.",
        "Structured typed API contracts and relational MySQL schema concepts for transaction & experiment tracking.",
        "Easily customizable in src/data/portfolio.ts—replace with your live project link and GitHub repository anytime.",
      ],
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "MySQL",
        "Python",
      ],
      image: "/images/project-analytics-workbench.svg",
      githubUrl:
        "https://github.com/kalikiri-divya-sree/insightpulse-analytics",
      category: "Full Stack Web · Editable Sample",
      featured: false,
      isEditableSample: true,
    },
  ],

  education: [
    {
      id: "btech-gitam",
      degree: "Bachelor of Technology (B.Tech)",
      field: "Computer Science and Engineering",
      institution: "GITAM University",
      location: "Bengaluru, Karnataka",
      year: "2022 – 2026",
      grade: "CGPA: 8.29",
      highlights: [
        "Coursework focus: Database Management Systems (DBMS), Python Programming, Machine Learning, and Software Engineering.",
      ],
    },
    {
      id: "intermediate-narayana",
      degree: "Intermediate (Class XII)",
      field: "Mathematics, Physics & Chemistry",
      institution: "Narayana Junior College",
      location: "Tirupati, Andhra Pradesh",
      year: "2020 – 2022",
      grade: "CGPA: 9.4",
    },
    {
      id: "secondary-indian-public",
      degree: "Secondary Education (Class X)",
      field: "High School Certificate",
      institution: "Indian Public High School",
      location: "Kalikiri, Andhra Pradesh",
      year: "2019 – 2020",
      grade: "CGPA: 10.0",
    },
  ],

  certifications: [
    {
      id: "infosys-ml-foundation",
      title: "Machine Learning Foundation",
      issuer: "Infosys Springboard",
      year: "2025",
      credentialNote:
        "Covered supervised & unsupervised ML concepts, feature engineering, and model evaluation.",
    },
    {
      id: "coursera-python",
      title: "Programming for Everybody (Getting Started with Python)",
      issuer: "Coursera",
      year: "2024",
      credentialNote:
        "Core Python syntax, functions, loops, data structures, and algorithmic problem solving.",
    },
  ],

  contact: {
    heading: "Let's Build Something Impactful",
    subheading:
      "I'm actively looking for entry-level Software Engineering, Full Stack, and Machine Learning opportunities where I can contribute with Python, SQL, and modern web technologies.",
    closingMessage:
      "Thank you for visiting my portfolio. Whether you have an exciting opportunity, a collaborative project idea, or simply want to connect—my inbox is always open.",
  },
};
