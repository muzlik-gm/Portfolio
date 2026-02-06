"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
  Section,
  Typography,
  ProfileImage,
  TechStack,
  Card,
  Button
} from "@/components/ui";
import { ParallaxBackground, MorphingShapes } from "@/components/effects";
import { personalInfo, timeline, skills, achievements, getSkillsByCategory } from "@/data/about";
import { projects, getFeaturedProjects } from "@/data/projects";
import { scrollReveal, staggerContainer, createSweepingTextAnimation } from "@/lib/animations";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";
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
  Smartphone,
  Layers,
  Zap,
  Cpu,
  HardDrive,
  GitBranch,
  Box
} from "lucide-react";

// Custom hook for scroll-based progress
const useScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  return scrollYProgress;
};

export function CustomAboutPage() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSkillCategory, setActiveSkillCategory] = useState('frontend');

  // Scroll animations
  const scrollProgress = useScrollProgress();

  // Intersection observers for different sections
  const heroRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const { ref: heroObserverRef, isIntersecting: heroVisible } = useIntersectionObserver({ threshold: 0.3 });
  const { ref: timelineObserverRef, isIntersecting: timelineVisible } = useIntersectionObserver({ threshold: 0.2 });
  const { ref: skillsObserverRef, isIntersecting: skillsVisible } = useIntersectionObserver({ threshold: 0.3 });
  const { ref: portfolioObserverRef, isIntersecting: portfolioVisible } = useIntersectionObserver({ threshold: 0.3 });
  const { ref: contactObserverRef, isIntersecting: contactVisible } = useIntersectionObserver({ threshold: 0.3 });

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
    const iconMap: { [key: string]: any } = {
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
      <div className="fixed inset-0 pointer-events-none z-0">
        <ParallaxBackground speed="slow">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <MorphingShapes />
        </ParallaxBackground>
      </div>

      {/* Hero Section - Unique Layout */}
      <motion.section
        ref={heroObserverRef}
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
        style={{ y: useTransform(scrollProgress, [0, 0.3], [0, -100]) }}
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
                <Typography variant="heading" className="text-foreground">
                    Hamza
                  </Typography>
              </motion.div>

              <motion.div variants={scrollReveal} transition={{ delay: 0.2 }}>
                <Typography variant="subheading" className="text-foreground/80">
                  Web & Game Developer
                </Typography>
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
              <Typography variant="body" className="text-lg leading-relaxed text-foreground/80">
                {personalInfo.bio}
              </Typography>
            </motion.div>

            <motion.div variants={scrollReveal} transition={{ delay: 0.8 }}>
               <div className="flex flex-col sm:flex-row gap-4">
                 <Button variant="primary" size="lg" className="whitespace-normal min-h-[3rem] flex items-center justify-center gap-2">
                   <span>View My Work</span>
                   <ChevronRight className="w-4 h-4" />
                 </Button>
                 <Button variant="secondary" size="lg" className="whitespace-normal min-h-[3rem] flex items-center justify-center gap-2">
                   <span>Get In Touch</span>
                   <Mail className="w-4 h-4" />
                 </Button>
               </div>
             </motion.div>
          </motion.div>

          {/* Right: Visual Profile */}
          <motion.div
            variants={scrollReveal}
            initial="hidden"
            animate={heroVisible ? "visible" : "hidden"}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <div className="relative w-80 h-80 mx-auto">
              {/* Animated background circles */}
              <motion.div
                className="absolute inset-0 border-2 border-primary/20 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-4 border border-accent/20 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              />

              {/* Profile Image */}
              <div className="absolute inset-8 rounded-full overflow-hidden border-4 border-background shadow-2xl">
                <ProfileImage className="w-full h-full object-cover" />
              </div>

              {/* Floating skill badges */}
              <motion.div
                className="absolute -top-4 -left-4 bg-accent/10 backdrop-blur-sm rounded-full p-3 border border-accent/30 shadow-sm"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Code2 className="w-6 h-6 text-accent" />
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -right-4 bg-accent/10 backdrop-blur-sm rounded-full p-3 border border-accent/30 shadow-sm"
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Rocket className="w-6 h-6 text-accent" />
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
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-accent/20"></div>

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
                  <Typography variant="subheading" className="font-bold text-white">
                    {item.year.slice(-2)}
                  </Typography>
                </div>

                {/* Content card */}
                <div className={`flex-1 max-w-md ${index % 2 === 0 ? 'ml-8' : 'mr-8'}`}>
                  <Card className="p-6 border-accent/20 hover:border-accent/40 shadow-soft hover:shadow-medium transition-all">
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
            <div className="flex bg-background/80 backdrop-blur-sm rounded-2xl p-2 border border-primary/20">
              {skillCategories.map((category, index) => {
                const Icon = category.icon;
                const isActive = activeSkillCategory === category.id;

                return (
                  <motion.button
                    key={category.id}
                    variants={scrollReveal}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setActiveSkillCategory(category.id)}
                    className={`flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all ${
                      isActive
                        ? 'bg-accent text-white shadow-lg'
                        : 'text-foreground/70 hover:text-foreground hover:bg-surface/50'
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
                {getSkillsByCategory(activeSkillCategory as any).map((skill, index) => (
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
                  Let's Build Something Amazing
                </Typography>
              </motion.div>

              <motion.div variants={scrollReveal} transition={{ delay: 0.2 }}>
                <Typography variant="body" className="text-lg text-foreground/80 max-w-2xl mx-auto">
                  I'm always excited to take on new challenges and collaborate on innovative projects.
                  Whether you have an idea or need help bringing your vision to life, let's connect!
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
                  {personalInfo.mission}
                </Typography>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}