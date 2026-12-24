// ============================================================
// portfolioData.js — Centralized configuration for R Vijay Subramanikandan's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "R Vijay Subramanikandan",
  firstName: "R Vijay Subramanikandan",
  brandName: "R Vijay Subramanikandan",
  title: "Python, AI/ML & Backend Developer",
  location: "Chennai, India",
  phone: "+91 97915 91333",
  emails: {
    primary: "vijaysubramanikandanr@gmail.com",
    secondary: "",
  },
  summary:
    "Computer Science undergraduate focused on Python development, applied AI, and building software solutions that address real-world problems, with an interest in Forward Deployed Engineering. Experienced in building computer vision pipelines with PyTorch, optimizing deep learning models, and architecting relational database backends.",
  resumeUrl: "/R_Vijay_Subramanikandan_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/VIJAYSUBRAMANIKANDAN",
  linkedin: "https://linkedin.com/in/r-vijay-subramanikandan",
  instagram: "",
};

export const heroContent = {
  greeting: "Hi, I'm R Vijay Subramanikandan",
  titleHighlight: "Python, AI/ML & Backend Dev",
  subtitle:
    "I build practical software solutions using Python, AI/ML, computer vision, and backend technologies to solve real-world problems",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:vijaysubramanikandanr@gmail.com?subject=Hiring%20Inquiry%20%E2%80%93%20Portfolio&body=Hello%20R%20Vijay%20Subramanikandan%2C%0D%0A%0D%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity%20with%20you.%0D%0A%0D%0ALooking%20forward%20to%20hearing%20from%20you.%0D%0ABest%20Regards%2C",
  },
  ctaResume: {
    text: "Download Resume",
    href: "/R_Vijay_Subramanikandan_Resume.pdf",
  },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `I'm <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">R. Vijay Subramanikandan</span>, a Computer Science undergraduate with a strong academic foundation (CGPA: 9.55/10). I build AI-powered software solutions using Python, PyTorch and Computer Vision, focusing on practical engineering, real-world problem-solving and developing solutions that address complex challenges`,
  techStack: ["Python", "PyTorch", "MySQL"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into intelligent software",
  description:
    "I follow a structured, research-driven, and engineering-first approach to turn complex problems into reliable AI and backend solutions.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by analyzing the problem domain, reviewing research baselines, and identifying constraints to build a solid technical foundation.",
    },
    {
      number: "02",
      title: "Architect",
      text: "Designing clean relational schemas, modular backend systems, and optimal model topologies tailored for real-world performance.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Implementing end-to-end Python, PyTorch, and backend pipelines with attention to code quality, efficiency, and maintainability.",
    },
    {
      number: "04",
      title: "Validate",
      text: "Rigorous benchmarking against baselines, testing inference speed, and optimizing models for resource-constrained execution.",
    },
  ],
  endText: "Ready to ship!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Python & Core Languages",
      skills: [
        { name: "Python", level: 95 },
        { name: "C++", level: 85 },
        { name: "Java", level: 82 },
        { name: "C", level: 80 },
        { name: "SQL", level: 90 },
      ],
    },
    {
      title: "AI & Machine Learning",
      skills: [
        { name: "PyTorch", level: 90 },
        { name: "TensorFlow", level: 80 },
        { name: "OpenCV", level: 88 },
        { name: "Vision Transformers (ViT)", level: 86 },
        { name: "Neural Architecture Search (NAS)", level: 84 },
        { name: "Transfer Learning & Embeddings", level: 85 },
      ],
    },
    {
      title: "Backend & Systems",
      skills: [
        { name: "Object-Oriented Programming", level: 92 },
        { name: "System Design", level: 84 },
        { name: "REST API Concepts", level: 86 },
        { name: "Relational Database Design", level: 90 },
      ],
    },
    {
      title: "Data & Databases",
      skills: [
        { name: "MySQL", level: 90 },
        { name: "DBMS", level: 88 },
        { name: "Data Structures & Algorithms", level: 88 },
        { name: "Atmospheric Scattering Models", level: 82 },
      ],
    },
    {
      title: "Tools & Engineering",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Linux", level: 82 },
        { name: "PyTorch Inference Pipelines", level: 88 },
        { name: "Model Validation & Testing", level: 86 },
      ],
    },
    {
      title: "CS Fundamentals",
      skills: [
        { name: "Data Structures & Algorithms", level: 90 },
        { name: "Operating Systems", level: 84 },
        { name: "Computer Networks", level: 82 },
        { name: "Database Management Systems", level: 90 },
      ],
    },
  ],
};

// Repurposed cinematic 2x2 grid: Highlights & Milestones from Resume
export const highlightsSection = {
  badge: "Highlights & Recognition",
  heading: "Research, Hackathons & Academic Excellence",
  description:
    "Key milestones where applied AI, system architecture, and leadership delivered measurable results.",
  categories: [
    {
      title: "Research Arena 2026 Winner",
      description:
        "Won First Prize at Crescent Institute of Science and Technology for Tracentra, an AI-powered multi-document evidence analysis system built with Python, FastAPI, React, and NLI.",
      stats: "1st Prize",
      icon: "🏆",
    },
    {
      title: "College Topper Certificate",
      description:
        "Recognized for Academic Excellence in B.Tech Computer Science and Engineering at B.S. Abdur Rahman Crescent Institute of Science and Technology.",
      stats: "CGPA 9.55 / 10",
      icon: "🎓",
    },
    {
      title: "Hacktronix Hackathon",
      description:
        "Led the team shortlisted among the top 50 applicants out of 2,000 applications, driving collaborative engineering and rapid prototyping.",
      stats: "Top 50 / 2,000",
      icon: "⚡",
    },
    {
      title: "Smart India Hackathon (SIH)",
      description:
        "Led a multidisciplinary development team to college-level qualification, directing software architecture planning, integration, and technical pitching.",
      stats: "Team Lead",
      icon: "🚀",
    },
  ],
};

export const internshipsList = [
  {
    organization: "IIITDM Kancheepuram – Chennai, India",
    role: "Computer Vision & Image Processing Intern",
    duration: "June 2026 – July 2026",
    summary: "Researched and built deep learning vision models for image restoration.",
    highlights: [
      "Engineered a NAS-based Vision Transformer (ViT) pipeline in Python and PyTorch for single-image dehazing utilizing semantic beta estimation.",
      "Implemented atmospheric scattering models and feature embedding extraction to restore image visibility under severe atmospheric noise.",
      "Constructed end-to-end model training, validation, and inference pipelines, evaluating model metrics against traditional CNN baselines.",
      "Optimized model performance through Neural Architecture Search (NAS) and transfer learning for resource-constrained execution.",
    ],
    tech: [
      "Python",
      "PyTorch",
      "Vision Transformers (ViT)",
      "NAS",
      "Atmospheric Scattering",
      "Transfer Learning",
    ],
  },
];

export const leadershipList = [
  {
    title: "Research Arena 2026 — Crescent Institute of Science and Technology",
    description:
      "Won First Prize for Tracentra, a query-guided, conflict-aware multi-document research evidence analysis system using Python, FastAPI, React, and Natural Language Inference (NLI).",
    role: "First Prize Winner",
    badge: "Research",
  },
  {
    title: "Academic Excellence — Crescent Institute of Science and Technology",
    description:
      "Received the College Topper Certificate for securing a CGPA of 9.55/10 in B.Tech Computer Science and Engineering.",
    role: "College Topper",
    badge: "Academic",
  },
  {
    title: "Founder & Project Lead — VELANTRA",
    description:
      "Spearheaded technical vision, system architecture design, and product roadmap for an AI-assisted agricultural marketplace. Managed sprint planning, documentation, and task allocation.",
    role: "Founder & Lead",
    badge: "Startup",
  },
  {
    title: "Executive Event Manager — Crescent Club of Finance",
    description:
      "Organized and executed multi-departmental college events, handling logistics, faculty coordination, and team management.",
    role: "Event Manager",
    badge: "Leadership",
  },
  {
    title: "General Organiser — CRES(P)RISE Club",
    description:
      "Contributed to organising placement-oriented activities and coordinating student engagement initiatives.",
    role: "General Organiser",
    badge: "Campus",
  },
  {
    title: "Team Lead — Smart India Hackathon (SIH)",
    description:
      "Led a multidisciplinary development team to college-level qualification in the national hackathon, directing software architecture, integration, and final judge pitch.",
    role: "Team Lead",
    badge: "Hackathon",
  },
  {
    title: "Team Lead — Hacktronix Hackathon",
    description:
      "Led the team shortlisted among the top 50 applicants from 2,000 applications for participation in Hacktronix Hackathon.",
    role: "Team Lead",
    badge: "Hackathon",
  },
  {
    title: "Hackathon & Tech Event Coordinator — Crescent Innovation and Startup Club",
    description:
      "Coordinated hackathons and technical events, and contributed to a government project associated with Chengalpattu.",
    role: "Tech Coordinator",
    badge: "Community",
  },
];

export const projects = [
  {
    id: "hazentra",
    number: "01",
    badge: "🚀 Live · Flagship Project",
    title: "Hazentra — NAS-Based Vision Transformer Dehazing Pipeline",
    description:
      "An automated single-image dehazing application employing Vision Transformers (ViT) and semantic density estimation. Applied Neural Architecture Search (NAS) to discover optimal deep network topologies, reducing model parameters while maintaining restoration fidelity, and integrated retrieval-augmented prediction and regression techniques to accelerate inference on hazy validation datasets.",
    techTags: [
      "Python",
      "PyTorch",
      "OpenCV",
      "Vision Transformers",
      "NAS",
      "CNNs",
    ],
    status: "Live",
    links: {
      github: "https://github.com/VIJAYSUBRAMANIKANDAN",
      demo: "https://hazentra.vercel.app/",
    },
    isFlagship: true,
  },
  {
    id: "velantra",
    number: "02",
    badge: "Jan 2025 – Present · In Progress",
    title: "VELANTRA – Smart Agriculture Digital Marketplace",
    description:
      "Architected a full relational database schema in MySQL for a direct-to-consumer digital agricultural marketplace, eliminating intermediary transaction overhead. Developed core backend modules for farmer registration, crop inventory listings, order routing, buyer profiles, and ledger payment tracking, with system specs for AI price prediction, demand forecasting, and voice-assisted interfaces.",
    techTags: [
      "Python",
      "SQL",
      "MySQL",
      "Relational Database Design",
      "System Architecture",
    ],
    status: "In Progress — Not Yet Deployed",
    links: {
      github: "https://github.com/VIJAYSUBRAMANIKANDAN",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "tracentra",
    number: "03",
    badge: "🏆 Research Arena 2026 — 1st Prize",
    title: "Tracentra – Multi-Document Conflict-Aware Evidence Analysis",
    description:
      "An open-source AI system for query-guided research evidence classification (Supporting, Contradicting, Uncertain, Unrelated) and two-stage citation verification. Built on a custom 25-feature linguistic NLI model in NumPy achieving 87.0% test accuracy, 0.855 macro F1-score, and 0.3 ms/sentence CPU-only inference (48 KB weights, zero GPU or paid API), with 89.5% overall citation verification accuracy (97.5% source existence, 91.0% claim support).",
    techTags: [
      "Python 3.11",
      "FastAPI",
      "React 18",
      "TypeScript",
      "NumPy NLI",
      "NLTK",
      "TailwindCSS",
      "Recharts",
    ],
    status: "Research Paper Completed — Not Yet Deployed",
    links: {
      github: "https://github.com/VIJAYSUBRAMANIKANDAN",
      demo: null,
    },
    isFlagship: false,
  },
];

export const education = {
  degree: "B.Tech in Computer Science and Engineering",
  institution: "B.S. Abdur Rahman Crescent Institute of Science and Technology",
  location: "Chennai, India",
  duration: "Aug 2024 – June 2028",
  cgpa: "9.55 / 10",
  honor: "College Topper Certificate",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
  ],
};

export const certificates = {
  featured: [
    {
      name: "Fundamentals of Network Security and Cryptography",
      issuer: "Packt · Coursera (Nov 13, 2026)",
      icon: "🔐",
      verifyUrl: "https://coursera.org/verify/CPDS3SELFXES",
    },
    {
      name: "Programming with CSS, Javascript and HTML",
      issuer: "BITS Pilani · Coursera (Nov 13, 2026)",
      icon: "💻",
      verifyUrl: "https://coursera.org/verify/F65JMOSB9X63",
    },
    {
      name: "College Topper Certificate (CGPA 9.55/10)",
      issuer: "Crescent Institute of Science and Technology",
      icon: "🎓",
      verifyUrl: null,
    },
    {
      name: "Research Arena 2026 — First Prize (Tracentra)",
      issuer: "Crescent Institute of Science and Technology",
      icon: "🏆",
      verifyUrl: null,
    },
  ],
  viewAllUrl: "/R_Vijay_Certificates.pdf",
};

export const softSkillsList = [
  {
    name: "Leadership",
    icon: "👑",
    desc: "Leading hackathon teams, campus clubs, and serving as Founder & Project Lead for VELANTRA.",
  },
  {
    name: "Technical Presenting",
    icon: "🎤",
    desc: "Delivering live architecture demos and technical pitches to stakeholders and evaluation panels.",
  },
  {
    name: "Team Collaboration",
    icon: "🤝",
    desc: "Working across multidisciplinary teams during SIH, Hacktronix, and research internships.",
  },
  {
    name: "Communication",
    icon: "💬",
    desc: "Clear technical documentation, stakeholder updates, and cross-team coordination.",
  },
  {
    name: "Problem Solving",
    icon: "🧩",
    desc: "Translating complex AI and backend challenges into clean, modular software systems.",
  },
  {
    name: "Research Mindset",
    icon: "🔬",
    desc: "Benchmarking deep learning pipelines, analyzing metrics, and iterating on architectures.",
  },
  {
    name: "Event Management",
    icon: "📅",
    desc: "Organizing multi-departmental college events, logistics, and faculty coordination.",
  },
  {
    name: "Time Management",
    icon: "⏰",
    desc: "Balancing a 9.55 CGPA alongside research, product building, and campus leadership.",
  },
];

export const footerContent = {
  taglines: [
    "Software Engineering & Applied AI",
    "Python · PyTorch · MySQL",
    "Computer Vision & Backend Systems",
  ],
  credential: "B.Tech CSE · CGPA 9.55",
  copyright: `© ${new Date().getFullYear()} R Vijay Subramanikandan | Built with React`,
};

// EmailJS Configuration
// Reads directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
