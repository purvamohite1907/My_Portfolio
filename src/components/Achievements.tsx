import ScrollReveal from './ScrollReveal';
import { motion } from 'framer-motion';
import { Trophy, Target, Lightbulb } from 'lucide-react';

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
    <section id="achievements" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="text-primary text-sm uppercase tracking-[0.3em] mb-3 text-center">Achievements</p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Notable <span className="gradient-text">Achievements</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((a, i) => (
            <ScrollReveal key={a.title} delay={0.15 * i}>
              <motion.div
                className="glass p-8 text-center card-hover group h-full"
                whileHover={{ scale: 1.03 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-5 group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                  <a.icon className="text-primary" size={30} />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{a.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{a.description}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
