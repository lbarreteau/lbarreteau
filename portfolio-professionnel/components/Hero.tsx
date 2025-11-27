import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { USER_PROFILE } from '../constants';

const Hero: React.FC = () => {
  const handleDownloadCV = (e: React.MouseEvent) => {
    e.preventDefault();
    alert("Ceci est une démo. Dans la version finale, ce bouton téléchargera le fichier PDF du CV.");
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Bonjour, moi c'est{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Louis
            </span>
          </h1>
          <p className="text-xl text-slate-400 mb-8 max-w-lg">
            {USER_PROFILE.bio}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#projects" 
              className="px-8 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all flex items-center justify-center gap-2 group"
            >
              Voir mes projets
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#"
              onClick={handleDownloadCV}
              className="px-8 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium border border-slate-700 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Télécharger CV
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center animate-fade-in relative">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full animate-pulse-slow opacity-20 blur-xl"></div>
            <img 
              src="https://picsum.photos/500/500?grayscale" 
              alt="Profile" 
              className="relative w-full h-full object-cover rounded-full border-4 border-slate-800 shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;