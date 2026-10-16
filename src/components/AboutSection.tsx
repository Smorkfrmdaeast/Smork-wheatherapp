import React from 'react';

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74v-8.37H5.06v8.37h2.8z" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const MailIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="px-4 py-16">
      <div className="max-w-4xl mx-auto glass p-8 fade-up show">
        <h2 className="text-3xl font-black mb-4 tracking-tight">About SMORK</h2>

        <p className="leading-8 opacity-85 text-base md:text-lg">
          SMORK Weather Pro is a professional frontend project built to showcase real UI engineering,
          responsive design, API integration, motion effects, and premium user experience.
          Created by SMORK as part of a growing journey in tech and software development.
        </p>

        {/* SOCIAL LINKS */}
        <div className="flex flex-wrap gap-4 mt-8 text-2xl items-center">
          <a
            href="https://github.com/Smorkfrmdaeast"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            aria-label="GitHub profile"
            className="glass p-3.5 hover:scale-110 hover:bg-white/20 transition-all cursor-pointer flex items-center justify-center text-inherit"
          >
            <GithubIcon className="w-5 h-5" />
          </a>

          <a
            href="https://www.linkedin.com/in/smorkfrmdaeast"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            aria-label="LinkedIn profile"
            className="glass p-3.5 hover:scale-110 hover:bg-white/20 transition-all cursor-pointer flex items-center justify-center text-inherit"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>

          <a
            href="https://www.instagram.com/smork_frmdaeast"
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram"
            aria-label="Instagram profile"
            className="glass p-3.5 hover:scale-110 hover:bg-white/20 transition-all cursor-pointer flex items-center justify-center text-inherit"
          >
            <InstagramIcon className="w-5 h-5" />
          </a>

          <a
            href="https://www.facebook.com/share/1DhHJPTRXL/"
            target="_blank"
            rel="noopener noreferrer"
            title="Facebook"
            aria-label="Facebook profile"
            className="glass p-3.5 hover:scale-110 hover:bg-white/20 transition-all cursor-pointer flex items-center justify-center text-inherit"
          >
            <FacebookIcon className="w-5 h-5" />
          </a>

          <a
            href="mailto:ifeanyinuels32@gmail.com"
            title="Email"
            aria-label="Send email"
            className="glass p-3.5 hover:scale-110 hover:bg-white/20 transition-all cursor-pointer flex items-center justify-center text-inherit"
          >
            <MailIcon className="w-5 h-5" />
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 dark:border-black/10 text-xs opacity-60 flex justify-between items-center">
          <span>© {new Date().getFullYear()} SMORK Weather Pro</span>
          <span>Crafted with React & Tailwind</span>
        </div>
      </div>
    </section>
  );
};
