import ScrollReveal from './ScrollReveal';
import { motion } from 'framer-motion';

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
    <section id="skills" className="section-padding relative">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/10 rounded-full blur-[150px] -translate-y-1/2" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal>
          <p className="text-primary text-sm uppercase tracking-[0.3em] mb-3 text-center">Skills</p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-foreground">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, ci) => (
            <ScrollReveal key={cat.title} delay={0.1 * ci}>
              <div className="glass p-8 card-hover h-full">
                <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent" />
                  {cat.title}
                </h3>
                <div className="space-y-5">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-foreground text-sm font-medium">{skill.name}</span>
                        <span className="text-muted-foreground text-sm">{skill.level}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
