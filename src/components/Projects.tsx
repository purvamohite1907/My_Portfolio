import ScrollReveal from './ScrollReveal';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'RoomBridge',
    subtitle: 'AI-based Roommate Matching Platform',
    description: 'A smart platform that uses AI to match compatible roommates based on preferences, habits, and lifestyle using Gemini AI for intelligent matching.',
    tech: ['React 18', 'TypeScript', 'Firebase', 'Gemini AI'],
    github: 'https://github.com/',
    live: '#',
    gradient: 'from-primary to-accent',
  },
  {
    title: 'Real Estate Management',
    subtitle: 'Property Management System',
    description: 'A comprehensive real estate management platform with property listings, user authentication, and admin dashboard for managing property data.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    github: 'https://github.com/',
    live: '#',
    gradient: 'from-accent to-primary',
  },
  {
    title: 'Rockfall Detection',
    subtitle: 'AI/ML Safety System',
    description: 'An intelligent system that detects and predicts rockfall events using machine learning algorithms and real-time sensor data analysis.',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'Flask'],
    github: 'https://github.com/',
    live: '#',
    gradient: 'from-primary via-accent to-primary',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal>
          <p className="text-primary text-sm uppercase tracking-[0.3em] mb-3 text-center">Projects</p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ScrollReveal key={project.title} delay={0.15 * i}>
              <motion.div
                className="glass overflow-hidden card-hover group h-full flex flex-col"
                whileHover={{ scale: 1.02 }}
              >
                {/* Gradient header */}
                <div className={`h-48 bg-gradient-to-br ${project.gradient} opacity-20 relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl font-black text-foreground/10">{project.title[0]}</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-foreground mb-1">{project.title}</h3>
                  <p className="text-primary text-sm mb-3">{project.subtitle}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg glass text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
                    >
                      <Github size={16} /> Code
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground text-sm font-medium hover:opacity-90 transition-all"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
