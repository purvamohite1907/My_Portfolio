import ScrollReveal from './ScrollReveal';
import { motion } from 'framer-motion';
import { ExternalLink, Github, FolderGit2 } from 'lucide-react';
import SectionIcon from './SectionIcon';

const projects = [
  {
    title: 'RoomBridge',
    subtitle: 'AI-based Roommate Matching Platform',
    description: 'A smart platform that uses AI to match compatible roommates based on preferences, habits, and lifestyle using Gemini AI for intelligent matching.',
    tech: ['React 18', 'TypeScript', 'Firebase', 'Gemini AI'],
    github: 'https://github.com/',
    live: '#',
    gradient: 'from-primary to-accent',
    image: '/projects/roombridge.svg',
  },
  {
    title: 'Real Estate Management',
    subtitle: 'Property Management System',
    description: 'A comprehensive real estate management platform with property listings, user authentication, and admin dashboard for managing property data.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    github: 'https://github.com/',
    live: '#',
    gradient: 'from-accent to-primary',
    image: '/projects/realestate.svg',
  },
  {
    title: 'Rockfall Detection',
    subtitle: 'AI/ML Safety System',
    description: 'An intelligent system that detects and predicts rockfall events using machine learning algorithms and real-time sensor data analysis.',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'Flask'],
    github: 'https://github.com/',
    live: '#',
    gradient: 'from-primary via-accent to-primary',
    image: '/projects/rockfall.svg',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 dark:bg-primary/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 dark:bg-accent/10 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal>
          <SectionIcon Icon={FolderGit2} />
          <motion.div
            className="inline-block mx-auto mb-3"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-primary text-sm uppercase tracking-[0.3em] text-center px-4 py-2 rounded-full bg-primary/10 dark:bg-primary/5 border border-primary/20">
              Projects
            </p>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ScrollReveal key={project.title} delay={0.15 * i}>
              <motion.div
                className="glass overflow-hidden card-hover group h-full flex flex-col backdrop-blur-xl border-2 border-border/30 dark:border-border/20 relative"
                whileHover={{ scale: 1.03, y: -10 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 * i }}
              >
                {/* Project Image */}
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 dark:from-primary/5 dark:to-accent/5">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  
                  {/* Floating badge */}
                  <motion.div
                    className="absolute top-4 right-4 px-3 py-1.5 rounded-full glass border border-border/30 dark:border-border/20 backdrop-blur-xl"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 * i + 0.2 }}
                  >
                    <span className="text-xs font-semibold gradient-text">Featured</span>
                  </motion.div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-primary text-sm mb-3 font-medium">{project.subtitle}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t, idx) => (
                      <motion.span
                        key={t}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 dark:bg-primary/5 text-primary border border-primary/20"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.05 * idx }}
                        whileHover={{ scale: 1.1 }}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg glass border border-border/30 dark:border-border/20 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all backdrop-blur-xl"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={16} /> Code
                    </motion.a>
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground text-sm font-medium hover:opacity-90 transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink size={16} /> Live Demo
                    </motion.a>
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
