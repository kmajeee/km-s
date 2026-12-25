export interface SkillItem {
  id: string;
  name: string;
  tag: string;
  color: string;
}

export interface SkillWorld {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  accentSecondary: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  image: string;
  accent: string;
  secondaryAccent: string;
  githubUrl: string;
  liveUrl?: string;
  category: string;
  details: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  tag: string;
  summary: string;
  focus: string[];
  accent: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  location?: string;
  type: string;
  description: string;
  accent: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  accent: string;
}

export const SITE_META = {
  brand: "MAJEETH",
  fullName: "Sheik Abdul Majeeth K M",
  roleLine: "Full Stack Developer | Mobile App Developer | AI & Robotics Enthusiast",
  heroEyebrow: "HELLO, I'M MAJEETH",
  heroHeadlineLine1: "Building The Future,",
  heroHeadlineLine2: "One Line At A Time.",
  resumePath: "/resume.pdf",
  heroVideoPath: "/videos/hero.mp4",
  heroImagePath: "/images/developer-hero.jpg",
  email: "kmmajeee@gmail.com",
  phone: "+91 6381586863",
  linkedin: "https://www.linkedin.com/in/majeethkm/",
  github: "https://github.com/kmajeee",
};

export const EDUCATION: EducationItem[] = [
  {
    id: "btech",
    degree: "B.Tech, Artificial Intelligence & Data Science",
    institution: "Francis Xavier Engineering College",
    period: "2023 – 2027",
    score: "CGPA: 8.03 / 10.00",
    accent: "#38bdf8",
  },
  {
    id: "hsc",
    degree: "Higher Secondary Education (Computer Science, Maths)",
    institution: "Francis Xavier School, CBSE",
    period: "2022 – 2023",
    score: "Percentage: 74.6%",
    accent: "#a855f7",
  },
];

export const NAV_ITEMS = [
  { id: "hero", label: "Home", index: "01" },
  { id: "about", label: "About", index: "02" },
  { id: "skills", label: "Skills", index: "03" },
  { id: "projects", label: "Projects", index: "04" },
  { id: "experience", label: "Experience", index: "05" },
  { id: "achievements", label: "Achievements", index: "06" },
  { id: "contact", label: "Contact", index: "07" },
] as const;

export const ABOUT_PARAGRAPHS = [
  "I'm Sheik Abdul Majeeth K M, a B.Tech Artificial Intelligence and Data Science student at Francis Xavier Engineering College.",
  "I'm passionate about building meaningful digital experiences through full-stack development, mobile applications, artificial intelligence and robotics.",
  "I enjoy transforming ideas into practical products that solve real-world problems.",
];

export const ABOUT_PANELS = [
  {
    id: "degree",
    title: "B.Tech Artificial Intelligence & Data Science",
    meta: "EDUCATION",
    accent: "#38bdf8",
  },
  {
    id: "college",
    title: "Francis Xavier Engineering College",
    meta: "INSTITUTION",
    accent: "#818cf8",
  },
  {
    id: "fullstack",
    title: "Full Stack Development",
    meta: "DISCIPLINE",
    accent: "#22d3ee",
  },
  {
    id: "ai-robotics",
    title: "AI & Robotics",
    meta: "SPECIALIZATION",
    accent: "#a855f7",
  },
  {
    id: "mobile",
    title: "Mobile Application Development",
    meta: "CRAFT",
    accent: "#60a5fa",
  },
];

export const SKILL_WORLDS: SkillWorld[] = [
  {
    id: "world-web",
    code: "WORLD A",
    title: "Web Development",
    subtitle: "Interactive Interfaces & Resilient APIs",
    description:
      "Crafting fluid full-stack web experiences with cinematic motion, clean architecture, and scalable JavaScript backends.",
    accent: "#38bdf8",
    accentSecondary: "#6366f1",
    skills: [
      { id: "react", name: "React", tag: "UI Engine", color: "#61dafb" },
      { id: "javascript", name: "JavaScript", tag: "Language", color: "#f7df1e" },
      { id: "typescript", name: "TypeScript", tag: "Typed JS", color: "#3178c6" },
      { id: "html", name: "HTML", tag: "Structure", color: "#e34f26" },
      { id: "css", name: "CSS", tag: "Styling", color: "#1572b6" },
      { id: "tailwind", name: "Tailwind", tag: "Design System", color: "#38bdf8" },
      { id: "nodejs", name: "Node.js", tag: "Runtime", color: "#68a063" },
      { id: "express", name: "Express.js", tag: "Backend API", color: "#cbd5e1" },
    ],
  },
  {
    id: "world-mobile",
    code: "WORLD B",
    title: "Mobile Development",
    subtitle: "Cross-Platform Experiences In Motion",
    description:
      "Building responsive, connected mobile applications that bridge real-world IoT hardware, live GPS maps, and smart cloud backends.",
    accent: "#22d3ee",
    accentSecondary: "#3b82f6",
    skills: [
      { id: "flutter", name: "Flutter", tag: "Cross-Platform", color: "#42a5f5" },
      { id: "dart", name: "Dart", tag: "Core Language", color: "#00b4ab" },
    ],
  },
  {
    id: "world-ai",
    code: "WORLD C",
    title: "AI & Machine Learning",
    subtitle: "Neural Networks, Vision & Language",
    description:
      "Designing intelligent pipelines spanning computer vision, natural language processing, voice assistants, and modern LLM workflows.",
    accent: "#a855f7",
    accentSecondary: "#38bdf8",
    skills: [
      { id: "python", name: "Python", tag: "Core AI", color: "#facc15" },
      { id: "nlp", name: "NLP", tag: "Language AI", color: "#c084fc" },
      { id: "cv", name: "Computer Vision", tag: "Perception", color: "#38bdf8" },
      { id: "llm", name: "LLM", tag: "GenAI", color: "#818cf8" },
    ],
  },
  {
    id: "world-robotics",
    code: "WORLD D",
    title: "Robotics & IoT",
    subtitle: "Embodied Intelligence & Edge Systems",
    description:
      "Bringing software into the physical world with ROS2 robotics stacks, physics simulation, edge AI compute, and embedded microcontrollers.",
    accent: "#10b981",
    accentSecondary: "#22d3ee",
    skills: [
      { id: "ros2", name: "ROS2", tag: "Middleware", color: "#38bdf8" },
      { id: "isaac", name: "NVIDIA Isaac Sim", tag: "Simulation", color: "#76b900" },
      { id: "jetson", name: "Jetson Orin Nano", tag: "Edge AI", color: "#84cc16" },
      { id: "rpi", name: "Raspberry Pi", tag: "Compute", color: "#f43f5e" },
      { id: "esp32", name: "ESP32", tag: "IoT Node", color: "#22d3ee" },
    ],
  },
  {
    id: "world-data",
    code: "WORLD E",
    title: "Databases & Analytics",
    subtitle: "Persistent Memory & Insight Engines",
    description:
      "Structuring real-time cloud stores, reliable embedded databases, and visual analytics dashboards for decision-ready intelligence.",
    accent: "#60a5fa",
    accentSecondary: "#f59e0b",
    skills: [
      { id: "mongodb", name: "MongoDB", tag: "NoSQL", color: "#4ade80" },
      { id: "firebase", name: "Firebase", tag: "Realtime Cloud", color: "#facc15" },
      { id: "sqlite", name: "SQLite", tag: "Embedded SQL", color: "#38bdf8" },
      { id: "powerbi", name: "Power BI", tag: "Analytics", color: "#f59e0b" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "smart-shopping-trolley",
    number: "01",
    title: "Smart Shopping Trolley",
    tagline: "Autonomous Retail Intelligence",
    category: "IoT · AI · Flutter",
    description:
      "An intelligent shopping experience combining NFC, IoT, Flutter and AI to make retail smarter, safer and more convenient.",
    details:
      "Designed to eliminate long checkout queues and elevate in-store safety, the Smart Shopping Trolley fuses contactless NFC user authentication, real-time automated billing synced via Firebase, personalized AI product recommendations, and dedicated IoT child-safety monitoring inside a cohesive Flutter mobile companion.",
    highlights: [
      "NFC Authentication",
      "Automated Billing",
      "AI Recommendations",
      "IoT Child Safety",
      "Firebase Integration",
    ],
    stack: ["Flutter", "Firebase", "IoT", "NFC", "AI"],
    image: "/images/project-smart-trolley.jpg",
    accent: "#22d3ee",
    secondaryAccent: "#6366f1",
    githubUrl: "https://github.com/kmajeee",
  },
  {
    id: "rydr",
    number: "02",
    title: "RYDR",
    tagline: "Live Group Cycling Universe",
    category: "Mobile · GPS · Realtime",
    description:
      "A real-time group cycling navigation platform designed to improve group ride coordination, tracking and safety.",
    details:
      "Built for cycling crews navigating urban corridors and coastal trails together, RYDR delivers live GPS navigation overlays, dynamic digital route maps, synchronized group rider tracking, and instant real-time communication so no rider gets left behind.",
    highlights: [
      "Animated Cyclists",
      "Live GPS Navigation",
      "Digital Route Maps",
      "Group Tracking",
      "Real-time Communication",
    ],
    stack: ["Flutter", "Dart", "GPS", "Firebase", "Maps"],
    image: "/images/project-rydr.jpg",
    accent: "#38bdf8",
    secondaryAccent: "#a855f7",
    githubUrl: "https://github.com/kmajeee",
  },
  {
    id: "groot-voice-assistant",
    number: "03",
    title: "Groot Voice Assistant",
    tagline: "Conversational Python AI",
    category: "Python · Voice AI · NLP",
    description:
      "A Python-powered personal voice assistant designed to interact through voice commands and perform everyday digital tasks.",
    details:
      "Groot listens, interprets natural spoken commands, and automates everyday desktop and digital workflows through responsive speech recognition, intelligent command routing, and crisp audio feedback.",
    highlights: [
      "Animated Sound Waves",
      "Voice Recognition",
      "AI Assistant Interface",
      "Python Automation",
    ],
    stack: ["Python", "Speech Recognition", "NLP", "Automation"],
    image: "/images/project-groot.jpg",
    accent: "#a855f7",
    secondaryAccent: "#22d3ee",
    githubUrl: "https://github.com/kmajeee",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "infosmite",
    role: "Python AI Intern",
    company: "Infosmite, Tirunelveli",
    tag: "MILESTONE 01",
    summary:
      "Focused on machine learning model development and deployment, gaining practical experience across the end-to-end ML lifecycle.",
    focus: ["Python", "Artificial Intelligence", "Machine Learning"],
    accent: "#38bdf8",
  },
  {
    id: "softrate",
    role: "AI Intern",
    company: "Softrate Tech Park, Chennai",
    tag: "MILESTONE 02",
    summary:
      "Built computer vision applications and data processing pipelines as part of applied AI project work.",
    focus: ["Applied AI", "Computer Vision", "Data Pipelines"],
    accent: "#a855f7",
  },
  {
    id: "thanas-tech",
    role: "Robotics Innovation Intern",
    company: "Thanas Tech, Tirunelveli",
    tag: "MILESTONE 03",
    summary:
      "Gained hands-on exposure to robotics, embedded systems, and AI integration using Jetson Orin Nano, Raspberry Pi, ESP32, ROS/ROS2, NVIDIA Isaac Sim, Isaac Lab, and Blender.",
    focus: ["Robotics", "Embedded Systems", "ROS/ROS2", "NVIDIA Isaac Sim"],
    accent: "#10b981",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "smart-25",
    title: "Best Oral Presentation",
    event: "SMART 25 International Conference",
    location: "Maldives",
    type: "INTERNATIONAL HONOR",
    description:
      "Recognized for excellence in research presentation, technical depth, and clear communication on an international conference stage.",
    accent: "#fbbf24",
  },
  {
    id: "aatral-25",
    title: "Special Award",
    event: "Aatral 25",
    type: "INNOVATION RECOGNITION",
    description:
      "Honored with a Special Award for innovative engineering execution and standout project impact at Aatral 25.",
    accent: "#f59e0b",
  },
];
