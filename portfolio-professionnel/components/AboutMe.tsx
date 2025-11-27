import React from 'react';
import { TrendingUp, Shield, Cpu, Plane, Heart, Coffee, Globe, MessagesSquare, Code, Sparkles } from 'lucide-react';
import { ABOUT_ME_DATA } from '../constants';
import RevealOnScroll from './RevealOnScroll';

const AboutMe: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'TrendingUp': return <TrendingUp className="w-6 h-6" />;
      case 'Shield': return <Shield className="w-6 h-6" />;
      case 'Cpu': return <Cpu className="w-6 h-6" />;
      case 'Plane': return <Plane className="w-6 h-6" />;
      default: return <Heart className="w-6 h-6" />;
    }
  };

  const getStatIcon = (label: string) => {
     if (label.includes('Langues')) return <MessagesSquare className="w-5 h-5" />;
     if (label.includes('code') || label.includes('Années')) return <Code className="w-5 h-5" />;
     return <Sparkles className="w-5 h-5" />;
  };

  return (
    <section id="about" className="py-24 bg-slate-900 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center md:text-left md:items-start">
          
          <div className="w-full">
            <RevealOnScroll>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Derrière <span className="text-indigo-400">le code</span>
              </h2>
              <div className="w-16 h-1 bg-indigo-500 rounded-full mb-8 mx-auto md:mx-0"></div>
              
              <p className="text-lg text-slate-300 leading-relaxed mb-10">
                {ABOUT_ME_DATA.description}
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                {ABOUT_ME_DATA.stats.map((stat, idx) => (
                  <div key={idx} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center hover:border-indigo-500/30 transition-colors">
                    <div className="text-indigo-400 flex justify-center mb-2">
                      {getStatIcon(stat.label)}
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wide">{stat.label}</div>
                  </div>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={400}>
              <h3 className="text-xl font-semibold text-white mb-6">Ce qui m'anime</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ABOUT_ME_DATA.interests.map((interest, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-slate-800 hover:bg-slate-700/80 transition-all duration-300 group text-left">
                    <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                      {getIcon(interest.icon)}
                    </div>
                    <div>
                      <h4 className="text-white font-medium">{interest.label}</h4>
                      <p className="text-sm text-slate-400">{interest.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;