import ScrollReveal from './ScrollReveal';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import SectionIcon from './SectionIcon';

const categories = [
  {
    title: 'Programming',
    skills: [
      { name: 'Java', level: 90 },
      { name: 'Python', level: 80 },
      { name: 'C', level: 70 },
      { name: 'C++', level: 75 },
    ],
  },
  {
    title: 'Web Development',
    skills: [
      { name: 'HTML/CSS', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'React', level: 80 },
      { name: 'Bootstrap', level: 85 },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'MongoDB', level: 75 },
      { name: 'Firebase', level: 80 },
    ],
  },
  {
    title: 'Core Subjects',
    skills: [
      { name: 'DSA', level: 85 },
      { name: 'OOP', level: 90 },
      { name: 'OS & CN', level: 75 },
      { name: 'AI/ML', level: 80 },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/20 dark:bg-accent/10 rounded-full blur-[150px] -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/20 dark:bg-primary/10 rounded-full blur-[150px]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal>
          <SectionIcon Icon={Code2} />
          <motion.div
            className="inline-block mx-auto mb-3"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-primary text-sm uppercase tracking-[0.3em] text-center px-4 py-2 rounded-full bg-primary/10 dark:bg-primary/5 border border-primary/20">
              Skills
            </p>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-foreground">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, ci) => (
            <ScrollReveal key={cat.title} delay={0.1 * ci}>
              <motion.div
                className="glass p-8 card-hover h-full backdrop-blur-xl border-2 border-border/30 dark:border-border/20 relative overflow-hidden group"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
                    <motion.span
                      className="w-3 h-3 rounded-full bg-gradient-to-r from-primary to-accent"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.7, 1, 0.7],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                    {cat.title}
                  </h3>
                  <div className="space-y-5">
                    {cat.skills.map((skill, i) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * i }}
                      >
                        <div className="flex justify-between mb-2">
                          <span className="text-foreground text-sm font-medium">{skill.name}</span>
                          <motion.span
                            className="text-primary text-sm font-semibold"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * i + 0.5 }}
                          >
                            {skill.level}%
                          </motion.span>
                        </div>
                        <div className="h-2.5 rounded-full bg-muted/50 dark:bg-muted/30 overflow-hidden relative">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-primary relative overflow-hidden"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                          >
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                              animate={{ x: ["-100%", "200%"] }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "linear",
                              }}
                            />
                          </motion.div>
                        </div>
                      </motion.div>
                    ))}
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

export default Skills;
