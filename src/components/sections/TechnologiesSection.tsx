"use client";

import LogoLoop from "@/components/ui/LogoLoop";
import { 
  SiReact, 
  SiNextdotjs, 
  SiTypescript, 
  SiTailwindcss,
  SiNodedotjs,
  SiPython,
  SiGit,
  SiDocker,
  SiMongodb,
  SiPostgresql
} from 'react-icons/si';

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiPython />, title: "Python", href: "https://www.python.org" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com" },
  { node: <SiDocker />, title: "Docker", href: "https://www.docker.com" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com" },
  { node: <SiPostgresql />, title: "PostgreSQL", href: "https://www.postgresql.org" },
];

export function TechnologiesSection() {
  return (
    <div className="relative py-8 bg-background">
      <div className="container mx-auto px-6">
        <div className="relative bg-white border-[3px] border-[#60594d] rounded-2xl py-6 shadow-pop overflow-hidden">
          <div className="absolute inset-0 halftone-pattern-subtle opacity-20 pointer-events-none" />
          <LogoLoop
            logos={techLogos}
            speed={60}
            direction="left"
            logoHeight={36}
            gap={40}
            hoverSpeed={10}
            scaleOnHover
            fadeOut
            fadeOutColor="#fafaf9"
            ariaLabel="Technology stack"
          />
        </div>
      </div>
    </div>
  );
}
