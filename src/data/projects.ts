// Project data for the portfolio
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  imageUrl?: string;
  featured: boolean;
  category: 'web' | 'game' | 'other';
  year: string;
  status: 'live' | 'development' | 'archived';
  isPlugin?: boolean;
}

export const projects: Project[] = [
  {
    id: "super-team",
    title: "Super Team",
    description: "An E-Commerce website that sells multiple types of products",
    longDescription: "Super Team is an E-Commerce platform that offered a wide variety of products across different categories. Built with modern web technologies, it features a clean user interface, secure payment processing, and an intuitive shopping experience. The project showcases full-stack development skills and modern e-commerce best practices.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Supabase"],
    liveUrl: "https://super-team.vercel.app",
    githubUrl: "",
    imageUrl: "/projects/super-team.png",
    featured: true,
    category: "web",
    year: "2025",
    status: "archived"
  },
  {
    id: "zypher-cloud",
    title: "Zypher Cloud",
    description: "A hosting provider offering Minecraft, VPS, Web, and Bot hosting at affordable prices",
    longDescription: "Zypher Cloud is a hosting provider that offers Minecraft server hosting, VPS solutions, web hosting, and bot hosting services at competitive prices. It is a Demo Project, based on an actual Hosting Provider!",
    technologies: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://zypher-cloud.vercel.app",
    githubUrl: "",
    imageUrl: "/projects/zypher-cloud.png",
    featured: true,
    category: "web",
    year: "2025",
    status: "archived"
  },
  {
    id: "cute-cloud",
    title: "Cute Cloud",
    description: "A hosting provider offering Minecraft, VPS, Web, and Bot hosting with a cute, user-friendly interface",
    longDescription: "Cute Cloud is a hosting provider that offers Minecraft server hosting, VPS solutions, web hosting, and bot hosting services with an emphasis on user-friendly design and affordable pricing. It is a Demo Project based on an actual Hosting Provider!.",
    technologies: ["React", "Next.js", "Tailwind CSS", "Node.js", "MongoDB"],
    liveUrl: "https://cute-cloud.vercel.app",
    githubUrl: "",
    imageUrl: "/projects/cute-cloud.png",
    featured: false,
    category: "web",
    year: "2025",
    status: "archived"
  },
  {
    id: "gamer-grove",
    title: "Gamer Grove",
    description: "An immersive gaming community platform where players connect, share experiences, and discover new games together.",
    longDescription: "Gamer Grove was the ultimate destination for gaming enthusiasts. It combined social networking with gaming discovery, featuring game reviews, community discussions, achievement tracking, and personalized game recommendations powered by advanced algorithms. The project has been terminated but showcases advanced full-stack development skills.",
    technologies: ["Next.js", "Prisma", "MongoDB", "Socket.io"],
    liveUrl: "",
    githubUrl: "",
    imageUrl: "/projects/gamer-grove.png",
    featured: false,
    category: "game",
    year: "2024",
    status: "archived"
  },
  {
    id: "true-combat-manager",
    title: "True Combat Manager",
    description: "A custom Plugin for Minecraft that adds custom abilities players can use during combat — making PvP more fun on any server and giving it its own identity",
    longDescription: "A custom Plugin for Minecraft that adds custom combat abilities for players — giving PvP a real twist and any server its own identity, while staying balanced and lightweight.",
    technologies: ["Java", "Paper API", "Spigot", "SQLite", "MySQL", "PlaceholderAPI", "WorldGuard", "ProtocolLib"],
    liveUrl: "https://modrinth.com/plugin/true-combat-manager",
    githubUrl: "https://github.com/muzlik-gm/True-Combat-Manager",
    imageUrl: "/projects/true-combat-manager.webp",
    isPlugin: true,
    featured: true,
    category: "game",
    year: "2026",
    status: "live"
  },
  {
    id: "muzliks-smp-starter",
    title: "Muzlik's SMP Starter",
    description: "A custom Plugin for Minecraft that takes the chaos out of SMP launches — one command handles the countdown, world border and early-game protection",
    longDescription: "A custom Plugin for Minecraft that takes the chaos out of SMP launches — one command runs a proper countdown, sets the world border and protects early game, so day one feels like an event.",
    technologies: ["Java", "Paper API", "Spigot", "Bukkit"],
    liveUrl: "https://modrinth.com/plugin/muzliks-smp-starter",
    imageUrl: "/projects/muzliks-smp-starter.webp",
    isPlugin: true,
    featured: false,
    category: "game",
    year: "2026",
    status: "live"
  },
  {
    id: "mc-dc-whitelister",
    title: "MC-DC Whitelister",
    description: "A complete Discord ↔ Minecraft community platform — self-whitelisting, role sync, moderation, activity tracking and analytics",
    longDescription: "A Discord ↔ Minecraft bridge that lets members whitelist themselves from Discord, keeps LuckPerms roles in sync with Discord roles and handles bans, kicks, mutes and notes from either side — paired once, then left alone.",
    technologies: ["Node.js", "Discord.js", "Java", "Paper API", "LuckPerms", "WebSocket", "REST API", "GitHub Actions"],
    liveUrl: "",
    githubUrl: "https://github.com/muzlik-gm/MC-DC-Whitelister",
    isPlugin: true,
    featured: false,
    category: "game",
    year: "2026",
    status: "live"
  },
  {
    id: "frostmc",
    title: "FrostMC",
    description: "A Fragment-based power system with 10 elemental fragments, 40+ abilities and a five-layer VFX engine",
    longDescription: "A Fragment-based power plugin built for FrostSMP — ten elemental fragments with 40+ abilities, a mana system, multi-block rituals and a five-layer VFX engine that scales particle density with server TPS.",
    technologies: ["Java", "Paper API", "Maven", "JSON", "Resource Pack", "VFX"],
    liveUrl: "",
    githubUrl: "https://github.com/muzlik-gm/FrostMC",
    isPlugin: true,
    featured: false,
    category: "game",
    year: "2026",
    status: "live"
  },
  {
    id: "animemagic",
    title: "AnimeMagic",
    description: "An anime-inspired magic plugin bringing Naruto, Tensura, Mushoku Tensei and One Piece schools to Paper",
    longDescription: "AnimeMagic is a magical-combat plugin for Paper 1.17 through 1.21+ that folds four anime worlds into one Minecraft server: Naruto, Tensura (That Time I Got Reincarnated as a Slime), Mushoku Tensei and One Piece. Thirteen spells are split across the four schools, and the v2 overhaul rewrote them as multi-phase, anime-accurate choreography — Rasengan forms, charges, thrusts and detonates with a spinning 3D sphere model and a three-layer explosion, Chidori channels into a teleport-dash lightning strike that paralyses its target, Fireball Jutsu runs hand-seal, inhale, exhale and impact phases with a Bezier trail, and Conqueror's Haki unleashes a fifteen-block shockwave of mass paralysis. Under the hood sits a real engine rather than hard-coded effects: a model registry of Blockbench-style models, a keyframe animation player with 22 easing functions, five particle animation primitives, seven selectable control schemes, and GUIs for spellbooks, school loadouts and a mastery tree. It ships with arenas and matchmaking, mana management, bStats metrics, a generated 28-texture pixel-art resource pack and 24+ JUnit tests. MIT licensed.",
    technologies: ["Java", "Paper API", "Maven", "Blockbench", "Resource Pack", "JUnit", "bStats"],
    liveUrl: "",
    githubUrl: "https://github.com/muzlik-gm/AnimeMagic",
    isPlugin: true,
    featured: false,
    category: "game",
    year: "2026",
    status: "live"
  },
  {
    id: "focus-forge",
    title: "Focus Forge",
    description: "Forgrin — a deep-work SaaS platform with focus sessions, Kanban tasks, analytics and team workspaces",
    longDescription: "The codebase behind Forgrin, a deep-work SaaS platform — timed focus sessions, a drag-and-drop Kanban board, productivity analytics, team workspaces and Stripe-backed Free, Pro and Team tiers.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "NextAuth.js", "Stripe", "Framer Motion", "Zod", "Jest"],
    liveUrl: "",
    githubUrl: "https://github.com/muzlik-gm/Focus-Forge",
    featured: false,
    category: "web",
    year: "2026",
    status: "archived"
  },
  {
    id: "snapweb",
    title: "SnapWeb",
    description: "A free website screenshot generator that captures pixel-perfect desktop, tablet and mobile views in seconds",
    longDescription: "A free screenshot generator that turns any public URL into a pixel-perfect desktop, tablet or mobile capture in seconds — PNG, JPEG or WebP, with full-page capture and a REST API on paid plans.",
    imageUrl: "/projects/snapweb.png",

    technologies: ["Next.js", "TypeScript", "Puppeteer", "Tailwind CSS", "REST API", "Vercel"],
    liveUrl: "https://snap-web-livid.vercel.app/",
    featured: false,
    category: "web",
    year: "2026",
    status: "live"
  },
];

export const getProjectsByCategory = (category: Project['category']) => {
  return projects.filter(project => project.category === category);
};

export const getFeaturedProjects = () => {
  return projects.filter(project => project.featured);
};

export const getProjectById = (id: string) => {
  return projects.find(project => project.id === id);
};