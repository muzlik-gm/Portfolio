"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import {
  Typography,
  ProfileImage,
  Card,
  Button
} from "@/components/ui";
import { personalInfo, timeline, getSkillsByCategory } from "@/data/about";
import { getFeaturedProjects } from "@/data/projects";
import { scrollReveal, staggerContainer } from "@/lib/animations";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import {
  Code2,
  Palette,
  Rocket,
  Award,
  ChevronRight,
  Github,
  ExternalLink,
  Mail,
  MapPin,
  Calendar,
  Database,
  Server,
  Wrench,
  Gamepad2,
  Monitor,
  Layers,
  Zap,
  Cpu,
  GitBranch,
  Box
} from "lucide-react";

export function CustomAboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSkillCategory, setActiveSkillCategory] = useState('frontend');

  // Intersection observers for different sections

  const { ref: heroObserverRef, isIntersecting: heroVisible } = useIntersectionObserver({ threshold: 0.3 }) as { ref: React.RefObject<HTMLDivElement>; isIntersecting: boolean };
  const { ref: timelineObserverRef, isIntersecting: timelineVisible } = useIntersectionObserver({ threshold: 0.2 }) as { ref: React.RefObject<HTMLDivElement>; isIntersecting: boolean };
  const { ref: skillsObserverRef, isIntersecting: skillsVisible } = useIntersectionObserver({ threshold: 0.3 }) as { ref: React.RefObject<HTMLDivElement>; isIntersecting: boolean };
  const { ref: portfolioObserverRef, isIntersecting: portfolioVisible } = useIntersectionObserver({ threshold: 0.3 }) as { ref: React.RefObject<HTMLDivElement>; isIntersecting: boolean };
  const { ref: contactObserverRef, isIntersecting: contactVisible } = useIntersectionObserver({ threshold: 0.3 }) as { ref: React.RefObject<HTMLDivElement>; isIntersecting: boolean };

  // Skill categories with icons
  const skillCategories = [
    { id: 'frontend', label: 'Frontend', icon: Code2, color: 'text-primary' },
    { id: 'backend', label: 'Backend', icon: Palette, color: 'text-accent' },
    { id: 'game', label: 'Game Dev', icon: Rocket, color: 'text-secondary' },
    { id: 'tools', label: 'Tools', icon: Award, color: 'text-neutral' },
  ];

  // Featured projects for portfolio preview
  const featuredProjects = getFeaturedProjects();

  // Technology icon mapping function
  const getTechnologyIcon = (techName: string) => {
    const iconMap: Record<string, React.ElementType> = {
      'React': Code2,
      'Next.js': Monitor,
      'TypeScript': Cpu,
      'JavaScript': Zap,
      'Tailwind CSS': Palette,
      'Node.js': Server,
      'Express': Server,
      'MongoDB': Database,
      'PostgreSQL': Database,
      'Python': Cpu,
      'Django': Server,
      'FastAPI': Server,
      'Git': GitBranch,
      'Docker': Box,
      'Kubernetes': Layers,
      'AWS': Server,
      'Firebase': Database,
      'GraphQL': Database,
      'REST API': Server,
      'Unity': Gamepad2,
      'C#': Cpu,
      'Blender': Wrench,
      'Three.js': Gamepad2,
      'WebGL': Gamepad2,
      'HTML': Monitor,
      'CSS': Palette,
      'SASS': Palette,
      'Webpack': Wrench,
      'Vite': Wrench,
      'Jest': Wrench,
      'Cypress': Wrench,
      'Figma': Palette,
      'Adobe XD': Palette,
      'Photoshop': Palette,
      'Illustrator': Palette
    };

    const IconComponent = iconMap[techName];
    return IconComponent ? <IconComponent className="w-6 h-6 text-accent" /> : <Code2 className="w-6 h-6 text-accent" />;
  };

  return (
    <div ref={containerRef} className="relative">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[#dcbf85] halftone-pattern" />

      {/* Hero Section - Unique Layout */}
      <motion.section
        ref={heroObserverRef}
        className="min-h-[80vh] flex items-center justify-center relative overflow-hidden pt-32 pb-20"
      >
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Personal Branding */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={heroVisible ? "visible" : "hidden"}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div variants={scrollReveal}>
                <div className="inline-block bg-[#8b635c] border-[4px] border-[#60594d] px-8 py-3 shadow-pop mb-4">
                  <Typography variant="hero" className="text-[#ddd78d] !mb-0 !text-6xl">
                    Hamza
                  </Typography>
                </div>
              </motion.div>

              <motion.div variants={scrollReveal} transition={{ delay: 0.2 }}>
                <div className="inline-block bg-[#ddd78d] border-[3px] border-[#60594d] px-6 py-2 shadow-pop-sm">
                  <Typography variant="subheading" className="text-[#60594d] font-black uppercase tracking-widest !mb-0">
                    Web & Game Developer
                  </Typography>
                </div>
              </motion.div>

              <motion.div variants={scrollReveal} transition={{ delay: 0.4 }}>
                <div className="flex items-center gap-2 text-sm text-foreground/60">
                  <MapPin className="w-4 h-4" />
                  <span>Pakistan</span>
                  <Calendar className="w-4 h-4 ml-4" />
                  <span>17 Years Old</span>
                </div>
              </motion.div>
            </div>

            <motion.div variants={scrollReveal} transition={{ delay: 0.6 }}>
              <div className="bg-white border-[3px] border-[#60594d] p-8 shadow-pop relative">
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-[#8b635c] border-[3px] border-[#60594d] rotate-12" />
                <Typography variant="body" className="text-lg leading-relaxed text-[#60594d] font-bold">
                  {personalInfo.bio}
                </Typography>
              </div>
            </motion.div>

            <motion.div variants={scrollReveal} transition={{ delay: 0.8 }}>
               <div className="flex flex-col sm:flex-row gap-6">
                 <Button variant="primary" size="lg" className="!py-5 flex-1 shadow-pop">
                   View My Work ↗
                 </Button>
                 <Button variant="secondary" size="lg" className="!py-5 flex-1 shadow-pop">
                   Get In Touch ✉
                 </Button>
               </div>
             </motion.div>
          </motion.div>

          {/* Right: Visual Profile */}
          {/* Right: Visual Profile */}
          <motion.div
            variants={scrollReveal}
            initial="hidden"
            animate={heroVisible ? "visible" : "hidden"}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto aspect-square">
              {/* Animated background elements */}
              <motion.div
                className="absolute inset-0 border-[6px] border-[#60594d] bg-[#ddd78d] shadow-pop rotate-3"
                animate={{ rotate: [3, -3, 3] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="absolute inset-0 border-[6px] border-[#60594d] overflow-hidden bg-white -rotate-3 shadow-pop transition-transform hover:rotate-0 duration-500">
                <ProfileImage className="w-full h-full object-cover scale-110 grayscale hover:grayscale-0 transition-all duration-500" />
                <div className="absolute inset-0 halftone-pattern opacity-30 pointer-events-none" />

                {/* Name Label */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#8b635c] border-[3px] border-[#60594d] px-6 py-2 shadow-pop-sm rotate-2">
                  <span className="text-[#ddd78d] font-black uppercase tracking-tighter text-2xl">HAMZA.DEV</span>
                </div>
              </div>

              {/* Floating skill icons */}
              <motion.div
                className="absolute -top-6 -right-6 bg-[#ddd78d] border-[3px] border-[#60594d] p-4 shadow-pop-sm z-20"
                animate={{ y: [-8, 8, -8], rotate: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Code2 className="w-8 h-8 text-[#60594d]" />
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -left-6 bg-[#93a29b] border-[3px] border-[#60594d] p-4 shadow-pop-sm z-20"
                animate={{ y: [8, -8, 8], rotate: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <Rocket className="w-8 h-8 text-[#60594d]" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Timeline Section - Clean Vertical Layout */}
      <section className="py-24" ref={timelineObserverRef}>
        <div className="container mx-auto px-6">
          <motion.div
            variants={scrollReveal}
            initial="hidden"
            animate={timelineVisible ? "visible" : "hidden"}
            className="text-center mb-16"
          >
            <Typography variant="heading" className="mb-4 text-foreground">
              My Journey
            </Typography>
            <Typography variant="body" className="text-foreground/60 max-w-2xl mx-auto">
              From first lines of code to building full-stack applications
            </Typography>
          </motion.div>

          {/* Vertical Timeline */}
          <div className="max-w-4xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-accent/40 shadow-sm"></div>

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                variants={scrollReveal}
                initial="hidden"
                animate={timelineVisible ? "visible" : "hidden"}
                transition={{ delay: index * 0.2 }}
                className={`flex items-center mb-16 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Timeline node */}
                <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 bg-accent border-4 border-background rounded-full flex items-center justify-center shadow-strong relative z-10">
                  <Typography variant="subheading" className="font-bold text-[#fafaf9]">
                    {item.year.slice(-2)}
                  </Typography>
                </div>

                {/* Content card */}
                <div className={`flex-1 max-w-md ${index % 2 === 0 ? 'ml-8' : 'mr-8'}`}>
                  <Card className="p-6 border-2 border-accent/30 hover:border-accent/50 shadow-soft hover:shadow-medium transition-all">
                    <Typography variant="subheading" className="mb-2 text-foreground">
                      {item.title}
                    </Typography>
                    <Typography variant="body" className="text-sm text-foreground/70 mb-3">
                      {item.year}
                    </Typography>
                    <Typography variant="body" className="text-sm leading-relaxed">
                      {item.description}
                    </Typography>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section - Clean Showcase */}
      <section className="py-24" ref={skillsObserverRef}>
        <div className="container mx-auto px-6">
          <motion.div
            variants={scrollReveal}
            initial="hidden"
            animate={skillsVisible ? "visible" : "hidden"}
            className="text-center mb-16"
          >
            <Typography variant="heading" className="mb-4 text-foreground">
              Skills & Technologies
            </Typography>
            <Typography variant="body" className="text-foreground/60 max-w-2xl mx-auto">
              Technologies I work with across different domains
            </Typography>
          </motion.div>

          {/* Category Tabs */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={skillsVisible ? "visible" : "hidden"}
            className="flex justify-center mb-12"
          >
            <div className="flex bg-white rounded-2xl p-2 border-[3px] border-[#60594d] shadow-pop">
              {skillCategories.map((category, index) => {
                const Icon = category.icon;
                const isActive = activeSkillCategory === category.id;

                return (
                  <motion.button
                    key={category.id}
                    variants={scrollReveal}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setActiveSkillCategory(category.id)}
                    className={`flex items-center gap-3 px-6 py-3 rounded-xl font-black uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-[#8b635c] text-white shadow-pop-accent -translate-y-1 -translate-x-1'
                        : 'text-[#60594d]/70 hover:text-[#60594d] hover:bg-[#dcbf85]/20'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {category.label}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={skillsVisible ? "visible" : "hidden"}
            className="max-w-4xl mx-auto"
          >
            <Card className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {getSkillsByCategory(activeSkillCategory as "frontend" | "backend" | "game" | "tools").map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    variants={scrollReveal}
                    transition={{ delay: index * 0.05 }}
                    className="text-center group"
                  >
                    <div className="w-16 h-16 mx-auto mb-3 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform border border-primary/20">
                      {getTechnologyIcon(skill.name)}
                    </div>
                    <Typography variant="body" className="font-medium">
                      {skill.name}
                    </Typography>
                    <div className="mt-2 flex justify-center">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full mr-1 ${
                            i < skill.proficiency ? 'bg-accent' : 'bg-accent/20'
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Preview Section */}
      <section className="py-24" ref={portfolioObserverRef}>
        <div className="container mx-auto px-6">
          <motion.div
            variants={scrollReveal}
            initial="hidden"
            animate={portfolioVisible ? "visible" : "hidden"}
            className="text-center mb-16"
          >
            <Typography variant="heading" className="mb-4 text-foreground">
              Featured Projects
            </Typography>
            <Typography variant="body" className="text-foreground/60 max-w-2xl mx-auto">
              A glimpse into my recent work and ongoing projects
            </Typography>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={scrollReveal}
                initial="hidden"
                animate={portfolioVisible ? "visible" : "hidden"}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="h-full flex flex-col group overflow-hidden">
                  <div className="aspect-video bg-primary/10 relative overflow-hidden border border-primary/20">
                    {project.imageUrl && (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                        >
                          <ExternalLink className="w-5 h-5 text-white" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                        >
                          <Github className="w-5 h-5 text-white" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-2">
                      <Typography variant="subheading" className="flex-1">
                        {project.title}
                      </Typography>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        project.status === 'live' ? 'bg-green-500/20 text-green-600' :
                        project.status === 'development' ? 'bg-yellow-500/20 text-yellow-600' :
                        'bg-gray-500/20 text-gray-600'
                      }`}>
                        {project.status}
                      </span>
                    </div>

                    <Typography variant="body" className="text-sm text-foreground/70 mb-4 flex-1">
                      {project.description}
                    </Typography>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <Button variant="secondary" size="sm" className="w-full whitespace-normal min-h-[2.5rem] flex items-center justify-center gap-2">
                      <span>View Project</span>
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={scrollReveal}
            initial="hidden"
            animate={portfolioVisible ? "visible" : "hidden"}
            transition={{ delay: 0.6 }}
            className="text-center mt-12"
          >
            <Button variant="primary" size="lg" className="whitespace-normal min-h-[3rem] flex items-center justify-center gap-2">
              <span>View All Projects</span>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Contact/CTA Section */}
      <section className="py-24 bg-primary/5" ref={contactObserverRef}>
        <div className="container mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={contactVisible ? "visible" : "hidden"}
            className="text-center space-y-8"
          >
            <div className="space-y-4">
              <motion.div variants={scrollReveal}>
                <Typography variant="heading" className="text-foreground">
                  Let&apos;s Build Something Amazing
                </Typography>
              </motion.div>

              <motion.div variants={scrollReveal} transition={{ delay: 0.2 }}>
                <Typography variant="body" className="text-lg text-foreground/80 max-w-2xl mx-auto">
                I&apos;m always excited to take on new challenges and collaborate on innovative projects.
                Whether you have an idea or need help bringing your vision to life, let&apos;s connect!
                </Typography>
              </motion.div>
            </div>

            <motion.div
              variants={scrollReveal}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button variant="primary" size="lg" className="whitespace-normal min-h-[3rem] flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                <span>Get In Touch</span>
              </Button>
              <Button variant="secondary" size="lg" className="whitespace-normal min-h-[3rem] flex items-center justify-center gap-2">
                <Github className="w-5 h-5" />
                <span>View GitHub</span>
              </Button>
            </motion.div>

            {/* Mission Statement Card */}
            <motion.div
              variants={scrollReveal}
              transition={{ delay: 0.6 }}
              className="max-w-4xl mx-auto mt-16"
            >
              <Card className="p-8 text-center">
                <Typography variant="subheading" className="text-accent mb-4">
                  My Mission
                </Typography>
                <Typography variant="body" className="text-xl leading-relaxed text-foreground/80">
                  &ldquo;{personalInfo.mission}&rdquo;
                </Typography>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}