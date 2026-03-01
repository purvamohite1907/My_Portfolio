import ScrollReveal from './ScrollReveal';
import { motion } from 'framer-motion';
import { Trophy, Target, Lightbulb } from 'lucide-react';
import SectionIcon from './SectionIcon';

const achievements = [
  {
    icon: Trophy,
    title: 'Techathon Participation',
    description: 'Participated in competitive hackathons, building innovative solutions under tight deadlines.',
  },
  {
    icon: Target,
    title: 'DSA Practice',
    description: 'Consistent problem solving on GeeksforGeeks, strengthening algorithmic thinking and coding skills.',
  },
  {
    icon: Lightbulb,
    title: 'Dipex 2026 Idea Presentation',
    description: 'Presented an innovative project idea at Dipex 2026, showcasing creativity and technical vision.',
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="section-padding relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/20 dark:bg-primary/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 dark:bg-accent/10 rounded-full blur-[150px]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal>
          <SectionIcon Icon={Trophy} gradient="from-accent to-primary" />
          <motion.div
            className="inline-block mx-auto mb-3"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-primary text-sm uppercase tracking-[0.3em] text-center px-4 py-2 rounded-full bg-primary/10 dark:bg-primary/5 border border-primary/20">
              Achievements
            </p>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Notable <span className="gradient-text">Achievements</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((a, i) => (
            <ScrollReveal key={a.title} delay={0.15 * i}>
              <motion.div
                className="glass p-8 text-center card-hover group h-full backdrop-blur-xl border-2 border-border/30 dark:border-border/20 relative overflow-hidden"
                whileHover={{ scale: 1.05, y: -10 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 * i }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="relative z-10">
                  <motion.div
                    className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 dark:from-primary/10 dark:to-accent/10 flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-all"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <a.icon className="text-primary" size={32} />
                  </motion.div>
                  <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {a.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {a.description}
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
