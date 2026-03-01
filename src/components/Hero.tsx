import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDown, Sparkles } from 'lucide-react';
import TypingEffect from './TypingEffect';
import profileImg from '@/assets/profile.jpeg';
import { personalInfo } from '@/config/personalInfo';

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: personalInfo.social.github, label: 'GitHub', color: 'hover:text-primary' },
    { icon: Linkedin, href: personalInfo.social.linkedin, label: 'LinkedIn', color: 'hover:text-accent' },
    { icon: Mail, href: `mailto:${personalInfo.contact.email}`, label: 'Email', color: 'hover:text-primary' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden">
      {/* Enhanced gradient blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/30 dark:bg-primary/20 rounded-full blur-[120px] animate-blob" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/30 dark:bg-accent/20 rounded-full blur-[120px] animate-blob-delay" />
      <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-primary/20 dark:bg-primary/10 rounded-full blur-[150px] animate-blob-delay-2" />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Profile Picture with enhanced animation */}
          <motion.div
            className="mb-8 relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent opacity-75 blur-2xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <div className="relative w-36 h-36 md:w-44 md:h-44 mx-auto rounded-full overflow-hidden gradient-border glow-violet ring-4 ring-primary/20 dark:ring-primary/10">
              <img
                src={profileImg}
                alt="Purva Mohite"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <motion.div
              className="absolute -top-2 -right-2 bg-gradient-to-r from-primary to-accent p-2 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-5 h-5 text-white" />
            </motion.div>
          </motion.div>

          <motion.p
            className="text-muted-foreground text-sm md:text-base uppercase tracking-[0.3em] mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Welcome to my portfolio
          </motion.p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground">
            Hi, I'm{' '}
            <span className="gradient-text">{personalInfo.name.split(' ')[0]}</span> 👋
          </h1>

          <div className="text-2xl md:text-4xl lg:text-5xl mb-8 min-h-[3rem] md:min-h-[4rem]">
            <TypingEffect />
          </div>

          <motion.p
            className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {personalInfo.tagline}
          </motion.p>

          {/* Enhanced CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.a
              href="#resume"
              className="group relative px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity"
                initial={false}
              />
              <span className="relative z-10 flex items-center justify-center gap-2">
                View Resume
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
            </motion.a>
            <motion.a
              href="#projects"
              className="px-8 py-3.5 rounded-xl glass border-2 border-border/50 dark:border-border/30 text-foreground font-semibold hover:border-primary/50 transition-all duration-300 backdrop-blur-xl"
              whileHover={{ scale: 1.05, borderColor: "hsl(var(--primary) / 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
            </motion.a>
          </motion.div>

          {/* Enhanced Social Icons */}
          <motion.div
            className="flex gap-5 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {socialLinks.map(({ icon: Icon, href, label, color }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-xl glass border border-border/30 text-muted-foreground ${color} hover:border-primary/50 transition-all duration-300 backdrop-blur-xl`}
                aria-label={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={22} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="text-muted-foreground" size={24} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
