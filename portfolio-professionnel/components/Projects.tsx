import React from 'react';
import { ExternalLink, Linkedin } from 'lucide-react';
import { PROJECTS } from '../constants';
import RevealOnScroll from './RevealOnScroll';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 relative">
       <div className="absolute inset-0 bg-slate-950 -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Projets Récents</h2>
            <div className="w-20 h-1 bg-indigo-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-slate-400">Une sélection de mes travaux personnels et professionnels, y compris mes contributions LinkedIn.</p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <RevealOnScroll key={project.id} delay={index * 100}>
              <div 
                className="group bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-indigo-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/20 hover:scale-[1.02]"
              >
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60 z-10" />
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 z-20">
                    {project.type === 'LinkedIn' ? (
                      <span className="bg-[#0077b5] text-white text-xs px-2 py-1 rounded flex items-center gap-1 shadow-lg">
                        <Linkedin className="w-3 h-3" /> LinkedIn
                      </span>
                    ) : (
                      <span className="bg-slate-800/90 backdrop-blur border border-slate-700 text-slate-300 text-xs px-2 py-1 rounded shadow-lg">
                        {project.type}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-3 group-hover:text-slate-300 transition-colors">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 group-hover:bg-indigo-500/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-indigo-400 transition-colors"
                  >
                    {project.type === 'LinkedIn' ? 'Voir le post' : 'Voir le projet'} <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;