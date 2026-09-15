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
    <div className="relative bg-transparent py-4">
      <div className="container mx-auto">
        {/* Logo Loop - No text, just icons */}
        <div className="relative" style={{ height: '60px', overflow: 'hidden' }}>
          <LogoLoop
            logos={techLogos}
            // Speed in pixels per second. The loop measures its own track
            // width, so 30 is a calm, constant speed on every screen size.
            speed={30}
            direction="left"
            logoHeight={36}
            gap={40}
            pauseOnHover
            scaleOnHover
            fadeOut
            fadeOutColor="var(--background)"
            ariaLabel="Technology stack"
          />
        </div>
      </div>
    </div>
  );
}
