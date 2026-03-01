import ScrollReveal from './ScrollReveal';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Code, Brain } from 'lucide-react';

const highlights = [
  { icon: GraduationCap, label: 'B.Tech AIML', value: 'AI & ML Engineering' },
  { icon: Award, label: 'CGPA', value: '8.48' },
  { icon: Award, label: 'Diploma', value: '93.31%' },
  { icon: Code, label: 'Core Skills', value: 'Java, DSA, OOP' },
];

const About = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="text-primary text-sm uppercase tracking-[0.3em] mb-3 text-center">About Me</p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
            Get to Know <span className="gradient-text">Me</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-16 text-lg leading-relaxed">
            I'm a B.Tech student specializing in Artificial Intelligence & Machine Learning,
            with a strong foundation in full-stack development and data structures. I thrive on
            building impactful applications that bridge the gap between cutting-edge AI research
            and practical software engineering.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <ScrollReveal key={item.label} delay={0.1 * i}>
              <motion.div
                className="glass p-6 text-center card-hover group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="text-primary" size={28} />
                </div>
                <p className="text-foreground font-bold text-xl mb-1">{item.value}</p>
                <p className="text-muted-foreground text-sm">{item.label}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Skill badges */}
        <ScrollReveal delay={0.3}>
          <div className="flex flex-wrap justify-center gap-3 mt-16">
            {['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Full Stack', 'Cloud Computing', 'Data Analysis', 'Problem Solving'].map((skill) => (
              <motion.span
                key={skill}
                className="px-4 py-2 rounded-full text-sm font-medium glass text-muted-foreground hover:text-primary hover:border-primary/30 transition-all cursor-default"
                whileHover={{ scale: 1.05, y: -2 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default About;
