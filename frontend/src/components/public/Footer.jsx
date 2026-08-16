import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-surface py-8 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted text-sm font-mono">
          © {new Date().getFullYear()} Shrikant Mhaske. All rights reserved.
        </p>
        <p className="text-muted text-sm flex items-center gap-1.5">
          Built with <span className="text-accent font-medium">Spring Boot & React</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
