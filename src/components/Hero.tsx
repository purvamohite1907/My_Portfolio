import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';
import TypingEffect from './TypingEffect';
import profileImg from '@/assets/profile.jpeg';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden">
      {/* Gradient blobs */}
      <div className="absolute top-1/4 -left-32 w-72 h-72 bg-primary/20 rounded-full blur-[120px] animate-blob" />
      <div className="absolute bottom-1/4 -right-32 w-72 h-72 bg-accent/20 rounded-full blur-[120px] animate-blob-delay" />
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[150px] animate-blob-delay-2" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Profile Picture */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="w-36 h-36 md:w-44 md:h-44 mx-auto rounded-full overflow-hidden gradient-border glow-violet">
              <img
                src={profileImg}
                alt="Purva Mohite"
                className="w-full h-full object-cover object-top"
              />
            </div>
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
            <span className="gradient-text">Purva</span> 👋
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
            Passionate about building intelligent systems and scalable web applications.
            Turning complex problems into elegant solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:opacity-90 transition-all duration-300 hover:shadow-[0_0_30px_-5px_hsl(263_70%_58%_/_0.5)]"
            >
              View Resume
            </a>
            <a
              href="#projects"
              className="px-8 py-3.5 rounded-lg glass border-border/50 text-foreground font-semibold hover:border-primary/50 transition-all duration-300"
            >
              Download Resume
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            className="flex gap-5 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {[
              { icon: Github, href: 'https://github.com/', label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com/', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:purva@example.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full glass text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 hover:glow-violet"
                aria-label={label}
              >
                <Icon size={22} />
              </a>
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
