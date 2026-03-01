import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-border/30 py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm flex items-center gap-1">
          Built with <Heart size={14} className="text-accent fill-accent" /> by Purva Mohite
        </p>
        <div className="flex gap-4">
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
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label={label}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
