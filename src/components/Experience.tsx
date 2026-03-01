import ScrollReveal from './ScrollReveal';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    title: 'Mobile App Development Intern',
    company: 'Tech Company',
    duration: 'Summer 2024',
    points: [
      'Developed cross-platform mobile applications using modern frameworks',
      'Collaborated with design teams to implement intuitive user interfaces',
      'Optimized app performance and reduced load times by 30%',
    ],
  },
  {
    title: 'Full Stack Developer Intern',
    company: 'Startup',
    duration: 'Winter 2024',
    points: [
      'Built RESTful APIs and integrated third-party services',
      'Developed responsive web applications using React and Node.js',
      'Implemented database schemas and optimized query performance',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <p className="text-primary text-sm uppercase tracking-[0.3em] mb-3 text-center">Experience</p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </ScrollReveal>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

          {experiences.map((exp, i) => (
            <ScrollReveal key={exp.title} delay={0.2 * i}>
              <div className={`relative flex flex-col md:flex-row gap-8 mb-12 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1/2 mt-2 z-10 glow-violet" />

                <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <motion.div
                    className="glass p-6 card-hover"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Briefcase className="text-primary" size={20} />
                      </div>
                      <div>
                        <h3 className="text-foreground font-bold text-lg">{exp.title}</h3>
                        <p className="text-muted-foreground text-sm">{exp.company} • {exp.duration}</p>
                      </div>
                    </div>
                    <ul className="space-y-2 mt-4">
                      {exp.points.map((p) => (
                        <li key={p} className="text-muted-foreground text-sm flex gap-2">
                          <span className="text-primary mt-1.5 shrink-0">•</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
