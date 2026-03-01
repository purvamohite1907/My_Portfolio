import ScrollReveal from './ScrollReveal';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import SectionIcon from './SectionIcon';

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
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/20 dark:bg-primary/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/20 dark:bg-accent/10 rounded-full blur-[150px]" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <ScrollReveal>
          <SectionIcon Icon={Briefcase} />
          <motion.div
            className="inline-block mx-auto mb-3"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-primary text-sm uppercase tracking-[0.3em] text-center px-4 py-2 rounded-full bg-primary/10 dark:bg-primary/5 border border-primary/20">
              Experience
            </p>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </ScrollReveal>

        <div className="relative">
          {/* Enhanced Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-transparent" />

          {experiences.map((exp, i) => (
            <ScrollReveal key={exp.title} delay={0.2 * i}>
              <div className={`relative flex flex-col md:flex-row gap-8 mb-16 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                {/* Enhanced Dot */}
                <motion.div
                  className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-primary to-accent -translate-x-1/2 mt-2 z-10 shadow-lg"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 * i, type: "spring" }}
                >
                  <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: 0.2 * i,
                    }}
                  />
                </motion.div>

                <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <motion.div
                    className="glass p-6 card-hover backdrop-blur-xl border-2 border-border/30 dark:border-border/20 relative overflow-hidden group"
                    whileHover={{ scale: 1.03, x: i % 2 === 0 ? -5 : 5 }}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 * i }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <div className="relative z-10">
                      <div className="flex items-start gap-3 mb-4">
                        <motion.div
                          className="p-2.5 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 dark:from-primary/10 dark:to-accent/10"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <Briefcase className="text-primary" size={20} />
                        </motion.div>
                        <div className="flex-1">
                          <h3 className="text-foreground font-bold text-lg mb-1">{exp.title}</h3>
                          <p className="text-muted-foreground text-sm flex items-center gap-2">
                            <span className="font-medium text-primary">{exp.company}</span>
                            <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                            <span>{exp.duration}</span>
                          </p>
                        </div>
                      </div>
                      <ul className="space-y-2.5 mt-4">
                        {exp.points.map((p, idx) => (
                          <motion.li
                            key={p}
                            className="text-muted-foreground text-sm flex gap-3"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 * i + 0.1 * idx }}
                          >
                            <span className="text-primary mt-1.5 shrink-0">•</span>
                            <span>{p}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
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
