import { motion } from 'framer-motion';
import { Download, Eye, Briefcase, GraduationCap, Code, Award, FileText } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionIcon from './SectionIcon';

const Resume = () => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Purva Mohite Resume.pdf';
    link.download = 'Purva_Mohite_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleView = () => {
    window.open('/Purva Mohite Resume.pdf', '_blank');
  };

  return (
    <section id="resume" className="section-padding relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 dark:bg-primary/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 dark:bg-accent/10 rounded-full blur-[150px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <ScrollReveal>
          <SectionIcon Icon={FileText} gradient="from-primary via-accent to-primary" />
          <motion.div
            className="inline-block mx-auto mb-3"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-primary text-sm uppercase tracking-[0.3em] text-center px-4 py-2 rounded-full bg-primary/10 dark:bg-primary/5 border border-primary/20">
              Resume
            </p>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
            My <span className="gradient-text">Resume</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-4">
            Download or view my complete resume with detailed information about my education, skills, and experience.
          </p>
          <motion.p 
            className="text-center text-sm text-primary font-medium mb-12"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            📄 Click "View Resume PDF" to see the full document
          </motion.p>
        </ScrollReveal>

        {/* Action Buttons */}
        <ScrollReveal delay={0.2}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <motion.button
              onClick={handleView}
              className="group relative px-8 py-4 rounded-xl glass border-2 border-border/30 dark:border-border/20 text-foreground font-semibold overflow-hidden backdrop-blur-xl flex items-center justify-center gap-3"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity"
              />
              <Eye size={20} className="relative z-10" />
              <span className="relative z-10">View Resume PDF</span>
            </motion.button>

            <motion.button
              onClick={handleDownload}
              className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold overflow-hidden flex items-center justify-center gap-3"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity"
              />
              <Download size={20} className="relative z-10" />
              <span className="relative z-10">Download Resume</span>
            </motion.button>
          </div>
        </ScrollReveal>

        {/* Resume Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ScrollReveal delay={0.3}>
            <motion.div
              className="glass p-6 backdrop-blur-xl border-2 border-border/30 dark:border-border/20 group"
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <motion.div
                  className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 dark:from-primary/10 dark:to-primary/5"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <GraduationCap className="text-primary" size={24} />
                </motion.div>
                <h3 className="text-lg font-bold text-foreground">Education</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• B.Tech in AI & ML - CGPA: 8.48</li>
                <li>• Diploma - 93.31%</li>
                <li>• Strong foundation in CS fundamentals</li>
              </ul>
            </motion.div>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <motion.div
              className="glass p-6 backdrop-blur-xl border-2 border-border/30 dark:border-border/20 group"
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <motion.div
                  className="p-3 rounded-xl bg-gradient-to-br from-accent/20 to-accent/10 dark:from-accent/10 dark:to-accent/5"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Code className="text-accent" size={24} />
                </motion.div>
                <h3 className="text-lg font-bold text-foreground">Technical Skills</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Java, Python, C, C++</li>
                <li>• React, JavaScript, HTML/CSS</li>
                <li>• MySQL, MongoDB, Firebase</li>
              </ul>
            </motion.div>
          </ScrollReveal>

          <ScrollReveal delay={0.5}>
            <motion.div
              className="glass p-6 backdrop-blur-xl border-2 border-border/30 dark:border-border/20 group"
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <motion.div
                  className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 dark:from-primary/10 dark:to-accent/10"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Briefcase className="text-primary" size={24} />
                </motion.div>
                <h3 className="text-lg font-bold text-foreground">Experience</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Mobile App Development Intern</li>
                <li>• Full Stack Developer Intern</li>
                <li>• Multiple project implementations</li>
              </ul>
            </motion.div>
          </ScrollReveal>

          <ScrollReveal delay={0.6}>
            <motion.div
              className="glass p-6 backdrop-blur-xl border-2 border-border/30 dark:border-border/20 group"
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <motion.div
                  className="p-3 rounded-xl bg-gradient-to-br from-accent/20 to-primary/20 dark:from-accent/10 dark:to-primary/10"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Award className="text-accent" size={24} />
                </motion.div>
                <h3 className="text-lg font-bold text-foreground">Achievements</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Techathon Participation</li>
                <li>• DSA Practice on GeeksforGeeks</li>
                <li>• Dipex 2026 Idea Presentation</li>
              </ul>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Resume;
