import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { SOCIALS } from '../constants';

const Footer: React.FC = () => {
  const getIcon = (name: string) => {
    switch(name) {
      case 'Github': return <Github className="w-5 h-5" />;
      case 'Linkedin': return <Linkedin className="w-5 h-5" />;
      case 'Twitter': return <Twitter className="w-5 h-5" />;
      default: return <Github className="w-5 h-5" />;
    }
  };

  return (
    <footer id="contact" className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2">Restons en contact</h3>
            <p className="text-slate-400 max-w-sm">
              À l'écoute de nouvelles opportunités en développement logiciel, cybersécurité et finance.
              N'hésitez pas à m'envoyer un message.
            </p>
            <a 
                href="mailto:louis.barreteau@epitech.eu" 
                className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 mt-4 transition-colors"
            >
                <Mail className="w-4 h-4" /> louis.barreteau@epitech.eu
            </a>
          </div>

          <div className="flex gap-6">
            {SOCIALS.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-indigo-600 transition-all duration-300 transform hover:-translate-y-1"
                aria-label={social.platform}
              >
                {getIcon(social.iconName)}
              </a>
            ))}
          </div>
        </div>
        
        <div className="border-t border-slate-900 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-600">
          <p>© {new Date().getFullYear()} Louis Barreteau. Tous droits réservés.</p>
          <p className="mt-2 md:mt-0">Fait avec React & Tailwind</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;