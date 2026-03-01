import ScrollReveal from './ScrollReveal';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Code, Brain, User } from 'lucide-react';
import SectionIcon from './SectionIcon';
import { personalInfo } from '@/config/personalInfo';

const highlights = [
  { icon: GraduationCap, label: 'B.Tech AIML', value: personalInfo.education[0]?.degree.split(' in ')[1] || 'AI & ML Engineering' },
  { icon: Award, label: 'CGPA', value: personalInfo.education[0]?.cgpa || '8.48' },
  { icon: Award, label: 'Diploma', value: personalInfo.education[1]?.percentage || '93.31%' },
  { icon: Code, label: 'Core Skills', value: 'Java, DSA, OOP' },
];

const About = () => {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-accent/20 dark:bg-accent/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-primary/20 dark:bg-primary/10 rounded-full blur-[100px]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal>
          <SectionIcon Icon={User} />
          <motion.div
            className="inline-block mx-auto mb-3"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-primary text-sm uppercase tracking-[0.3em] text-center px-4 py-2 rounded-full bg-primary/10 dark:bg-primary/5 border border-primary/20">
              About Me
            </p>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
            Get to Know <span className="gradient-text">Me</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image Section */}
          <ScrollReveal delay={0.2}>
            <motion.div
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative glass p-6 backdrop-blur-xl border-2 border-border/30 dark:border-border/20 rounded-2xl overflow-hidden group">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="relative rounded-xl overflow-hidden">
                  <motion.img
                    src="/girl with laptop.jpg"
                    alt="Girl working on laptop"
                    className="w-full h-auto object-cover rounded-lg"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  />
                  {/* Gradient overlay for better text visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card/20 to-transparent pointer-events-none" />
                </div>
                
                {/* Floating badges */}
                <motion.div
                  className="absolute top-8 right-8 px-4 py-2 rounded-full glass border border-border/30 dark:border-border/20 backdrop-blur-xl shadow-lg"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <span className="text-sm font-semibold gradient-text">AI/ML</span>
                </motion.div>
                
                <motion.div
                  className="absolute bottom-8 left-8 px-4 py-2 rounded-full glass border border-border/30 dark:border-border/20 backdrop-blur-xl shadow-lg"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                >
                  <span className="text-sm font-semibold gradient-text">Full Stack</span>
                </motion.div>
                
                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full" />
                <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-accent/20 to-transparent rounded-tr-full" />
              </div>
            </motion.div>
          </ScrollReveal>

          {/* Text Section */}
          <ScrollReveal delay={0.3}>
            <div className="space-y-6">
              <p className="text-muted-foreground text-lg leading-relaxed">
                I'm a B.Tech student specializing in Artificial Intelligence & Machine Learning,
                with a strong foundation in full-stack development and data structures.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                I thrive on building impactful applications that bridge the gap between cutting-edge 
                AI research and practical software engineering. My passion lies in solving complex 
                problems with elegant, scalable solutions.
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                {['🎓 B.Tech AIML', '💡 Problem Solver', '🚀 Full Stack Dev', '🤖 AI Enthusiast'].map((item, i) => (
                  <motion.span
                    key={item}
                    className="px-4 py-2 rounded-full text-sm font-medium glass border border-border/30 dark:border-border/20 backdrop-blur-xl"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i }}
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <ScrollReveal key={item.label} delay={0.1 * i}>
              <motion.div
                className="glass p-6 text-center card-hover group relative overflow-hidden backdrop-blur-xl border-2 border-border/30 dark:border-border/20"
                whileHover={{ scale: 1.05, y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="relative z-10">
                  <motion.div
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 dark:from-primary/10 dark:to-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <item.icon className="text-primary" size={28} />
                  </motion.div>
                  <p className="text-foreground font-bold text-xl mb-1">{item.value}</p>
                  <p className="text-muted-foreground text-sm">{item.label}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Enhanced skill badges */}
        <ScrollReveal delay={0.3}>
          <div className="flex flex-wrap justify-center gap-3 mt-16">
            {['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Full Stack', 'Cloud Computing', 'Data Analysis', 'Problem Solving'].map((skill, i) => (
              <motion.span
                key={skill}
                className="px-5 py-2.5 rounded-full text-sm font-medium glass border border-border/30 dark:border-border/20 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all cursor-default backdrop-blur-xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i }}
                whileHover={{ scale: 1.1, y: -3 }}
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
