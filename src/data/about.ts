// About section data
export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  type: 'milestone' | 'project' | 'learning';
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'game' | 'tools';
  proficiency: number; // 1-5 scale
  icon?: string;
}

export const personalInfo = {
  name: "Hamza",
  age: 17,
  location: "Pakistan",
  title: "Web & Game Developer",
  bio: "I'm a passionate Web & Game Developer from Pakistan. I like coding alot, and by alot I actually mean it. To-Be-Honest I spend most of my time programming something new or just recreating my versions of Famous SaaS products or just creating a new design. Even though I started Web Developement at the age of 15!",
  mission: "To create Beautiful & Powerful Websites that serves solely to it's Users and Benifit them in every way.",
  values: [
    "Innovation through simplicity",
    "User-centered design",
    "Continuous learning",
    "Community collaboration"
  ]
};

export const timeline: TimelineItem[] = [
  {
    year: "Early 2023",
    title: "Discovered Programming",
    description: "I discovered programming and got completely hooked. I created multiple small projects purely to learn the ropes — none of them worth naming, but every one of them taught me something new.",
    type: "milestone"
  },
  {
    year: "Midst 2023",
    title: "Web Development Journey",
    description: "Started learning HTML, CSS, and JavaScript properly, and built my first simple websites.",
    type: "learning"
  },
  {
    year: "Early 2024",
    title: "React & Modern Frameworks",
    description: "Started learning multiple frameworks like React & Vite (mainly).",
    type: "learning"
  },
  {
    year: "Midst 2024",
    title: "Gamer Grove",
    description: "Created Gamer Grove, an immersive gaming community platform — my first big full-stack project, and the one that pulled me into game development.",
    type: "project"
  },
  {
    year: "2025",
    title: "Professional Projects",
    description: "I started working on full-stack projects like Game-Grove, ZypherCloud and some other projects for learning purposes.",
    type: "project"
  },
  {
    year: "Late 2025",
    title: "Focus Forge",
    description: "Created Focus Forge — the codebase behind Forgrin, a deep-work SaaS platform with focus sessions, a Kanban board, productivity analytics and team workspaces.",
    type: "project"
  },
  {
    year: "Late 2025 – 2026",
    title: "Plugin Development Era",
    description: "Started creating Minecraft plugins: True Combat Manager, Muzlik's SMP Starter, MC-DC Whitelister, FrostMC and AnimeMagic — from combat abilities and SMP tooling to Discord bridges and anime-accurate magic systems.",
    type: "project"
  },
  {
    year: "2026",
    title: "SnapWeb",
    description: "Built and launched SnapWeb, a free website screenshot generator that captures pixel-perfect desktop, tablet and mobile views in seconds.",
    type: "project"
  }
];

export const skills: Skill[] = [
  // Frontend
  { name: "React", category: "frontend", proficiency: 5 },
  { name: "Next.js", category: "frontend", proficiency: 5 },
  { name: "Tailwind CSS", category: "frontend", proficiency: 5 },
  { name: "HTML", category: "frontend", proficiency: 5 },
  { name: "CSS", category: "frontend", proficiency: 5 },
  { name: "JavaScript", category: "frontend", proficiency: 5 },
  
  // Backend
  { name: "Node.js", category: "backend", proficiency: 4 },
  { name: "Express", category: "backend", proficiency: 4 },
  { name: "MongoDB", category: "backend", proficiency: 4 },
  
  // Game Development
  { name: "Unity", category: "game", proficiency: 3 },
  { name: "C#", category: "game", proficiency: 3 },
  
  // Tools
  { name: "Git", category: "tools", proficiency: 4 },
  { name: "Vercel", category: "tools", proficiency: 5 },
];

export const getSkillsByCategory = (category: Skill['category']) => {
  return skills.filter(skill => skill.category === category);
};

export const achievements = [
  "Multiple Successfuly Deployements (I mean Working!)",
  "Self-taught developer with continuous learning mindset",
  "Active in developer communities (Sometime)",
  "I've Life Man, can't just Stare at Screen"
];