import { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import SectionIcon from './SectionIcon';
import { personalInfo } from '@/config/personalInfo';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => setIsSending(false), 2000);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-primary/20 dark:bg-primary/10 rounded-full blur-[150px] -translate-x-1/2" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 dark:bg-accent/10 rounded-full blur-[150px]" />

      <div className="max-w-4xl mx-auto relative z-10">
        <ScrollReveal>
          <SectionIcon Icon={MessageSquare} gradient="from-accent to-primary" />
          <motion.div
            className="inline-block mx-auto mb-3"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-primary text-sm uppercase tracking-[0.3em] text-center px-4 py-2 rounded-full bg-primary/10 dark:bg-primary/5 border border-primary/20">
              Contact
            </p>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
            Feel free to reach out for collaborations, opportunities, or just a friendly hello!
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Enhanced Info Cards */}
          <div className="md:col-span-2 space-y-6">
            <ScrollReveal delay={0.1}>
              <motion.div
                className="glass p-6 flex items-center gap-4 backdrop-blur-xl border-2 border-border/30 dark:border-border/20 group"
                whileHover={{ scale: 1.03, x: 5 }}
              >
                <motion.div
                  className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 dark:from-primary/10 dark:to-primary/5 group-hover:scale-110 transition-transform"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Mail className="text-primary" size={22} />
                </motion.div>
                <div>
                  <p className="text-foreground font-medium text-sm mb-1">Email</p>
                  <a 
                    href={`mailto:${personalInfo.contact.email}`}
                    className="text-muted-foreground text-sm hover:text-primary transition-colors"
                  >
                    {personalInfo.contact.email}
                  </a>
                </div>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.15}>
              <motion.div
                className="glass p-6 flex items-center gap-4 backdrop-blur-xl border-2 border-border/30 dark:border-border/20 group"
                whileHover={{ scale: 1.03, x: 5 }}
              >
                <motion.div
                  className="p-3 rounded-xl bg-gradient-to-br from-accent/20 to-accent/10 dark:from-accent/10 dark:to-accent/5 group-hover:scale-110 transition-transform"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Phone className="text-accent" size={22} />
                </motion.div>
                <div>
                  <p className="text-foreground font-medium text-sm mb-1">Phone</p>
                  <a 
                    href={`tel:${personalInfo.contact.phone}`}
                    className="text-muted-foreground text-sm hover:text-accent transition-colors"
                  >
                    {personalInfo.contact.phone}
                  </a>
                </div>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <motion.div
                className="glass p-6 flex items-center gap-4 backdrop-blur-xl border-2 border-border/30 dark:border-border/20 group"
                whileHover={{ scale: 1.03, x: 5 }}
              >
                <motion.div
                  className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 dark:from-primary/10 dark:to-accent/10 group-hover:scale-110 transition-transform"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <MapPin className="text-primary" size={22} />
                </motion.div>
                <div>
                  <p className="text-foreground font-medium text-sm mb-1">Location</p>
                  <p className="text-muted-foreground text-sm">{personalInfo.contact.location}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>

          {/* Enhanced Form */}
          <ScrollReveal delay={0.2} className="md:col-span-3">
            <motion.form
              onSubmit={handleSubmit}
              className="glass p-8 space-y-5 backdrop-blur-xl border-2 border-border/30 dark:border-border/20"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <motion.div whileFocus={{ scale: 1.02 }}>
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-muted/50 dark:bg-muted/30 border-2 border-border/50 dark:border-border/30 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:bg-muted/70 dark:focus:bg-muted/40 transition-all"
                />
              </motion.div>
              <motion.div whileFocus={{ scale: 1.02 }}>
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-muted/50 dark:bg-muted/30 border-2 border-border/50 dark:border-border/30 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:bg-muted/70 dark:focus:bg-muted/40 transition-all"
                />
              </motion.div>
              <motion.div whileFocus={{ scale: 1.02 }}>
                <textarea
                  placeholder="Your Message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-muted/50 dark:bg-muted/30 border-2 border-border/50 dark:border-border/30 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:bg-muted/70 dark:focus:bg-muted/40 transition-all resize-none"
                />
              </motion.div>
              <motion.button
                type="submit"
                disabled={isSending}
                className="w-full py-3.5 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-60 relative overflow-hidden group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity"
                />
                <span className="relative z-10 flex items-center gap-2">
                  {isSending ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                    />
                  ) : (
                    <>
                      <Send size={18} /> Send Message
                    </>
                  )}
                </span>
              </motion.button>
            </motion.form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
