import React from 'react';
import { CyberNovaLogo, NAV_LINKS, TwitterIcon, LinkedInIcon } from '../constants';
import { NavLink } from '../types';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900/50 border-t border-slate-800">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div className="text-center md:text-left">
            <a href="#home">
                <CyberNovaLogo />
            </a>
          </div>
          <nav className="flex flex-wrap justify-center space-x-6">
            {NAV_LINKS.map((link: NavLink) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-400 hover:text-green-400 transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex space-x-6">
            <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
              <TwitterIcon />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
              <LinkedInIcon />
            </a>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-gray-500 text-sm">
          <p>&copy; {currentYear} CyberNova Technology Concepts. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;