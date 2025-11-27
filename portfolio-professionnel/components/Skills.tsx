import React, { useState } from 'react';
import { SKILLS, PROJECTS } from '../constants';
import { Layout, Database, Terminal, Users, X, ExternalLink } from 'lucide-react';
import { Project } from '../types';
import RevealOnScroll from './RevealOnScroll';

const Skills: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  
  // Regrouper les compétences par catégorie
  const categories = {
    Frontend: SKILLS.filter(s => s.category === 'Frontend'),
    Backend: SKILLS.filter(s => s.category === 'Backend'),
    Tools: SKILLS.filter(s => s.category === 'Tools'),
    'Soft Skills': SKILLS.filter(s => s.category === 'Soft Skills'),
  };

  const getIcon = (category: string) => {
    switch(category) {
      case 'Frontend': return <Layout className="w-6 h-6 text-indigo-400" />;
      case 'Backend': return <Database className="w-6 h-6 text-purple-400" />;
      case 'Tools': return <Terminal className="w-6 h-6 text-emerald-400" />;
      case 'Soft Skills': return <Users className="w-6 h-6 text-pink-400" />;
      default: return <Layout className="w-6 h-6 text-slate-400" />;
    }
  };

  // Filtrer les projets basés sur la compétence sélectionnée
  const getProjectsForSkill = (skillName: string): Project[] => {
    return PROJECTS.filter(project => 
      project.tags.some(tag => {
        const normalizedTag = tag.toLowerCase();
        const normalizedSkill = skillName.toLowerCase();
        return normalizedSkill.includes(normalizedTag) || normalizedTag.includes(normalizedSkill);
      })
    );
  };

  const filteredProjects = selectedSkill ? getProjectsForSkill(selectedSkill) : [];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-1/4 right-0 w-96 h-96 bg-indigo-900/10 rounded-full blur-[120px]" />
         <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-900/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Expertise Technique
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Cliquez sur une compétence pour voir les projets associés.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(categories).map(([category, skills], index) => (
            <RevealOnScroll key={category} delay={index * 150}>
              <div 
                className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-8 rounded-2xl hover:border-indigo-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 group h-full"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-slate-800 rounded-xl group-hover:bg-slate-700 transition-colors duration-300 shadow-inner group-hover:scale-110 transform">
                    {getIcon(category)}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-100">{category}</h3>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <button 
                      key={skill.name}
                      onClick={() => setSelectedSkill(skill.name)}
                      className="relative px-4 py-2 bg-slate-800 rounded-lg text-slate-300 font-medium text-sm border border-slate-700/50 hover:border-indigo-500 hover:text-white hover:bg-indigo-600/20 hover:shadow-lg hover:shadow-indigo-500/20 transition-all cursor-pointer hover:-translate-y-1 duration-200"
                    >
                      <span>{skill.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Modal / Overlay des projets liés */}
      {selectedSkill && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm transition-opacity" 
            onClick={() => setSelectedSkill(null)}
          />
          
          <div className="relative bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col animate-fade-in scale-100 opacity-100 transition-all">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
              <div>
                <h3 className="text-xl text-slate-400">Projets utilisant</h3>
                <h2 className="text-2xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                  {selectedSkill}
                </h2>
              </div>
              <button 
                onClick={() => setSelectedSkill(null)}
                className="p-2 rounded-full hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto custom-scrollbar">
              {filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredProjects.map(project => (
                    <div key={project.id} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 group/card hover:border-indigo-500/50 transition-all">
                      <div className="h-32 overflow-hidden relative">
                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10 opacity-60"></div>
                        <img 
                          src={project.imageUrl} 
                          alt={project.title} 
                          className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-white text-lg mb-2">{project.title}</h4>
                        <p className="text-slate-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                        <a 
                          href={project.link} 
                          target="_blank" 
                          rel="noreferrer"
                          className="inline-flex items-center text-sm text-indigo-400 hover:text-indigo-300 font-medium"
                        >
                          Voir le projet <ExternalLink className="w-3 h-3 ml-1" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Terminal className="w-8 h-8 text-slate-500" />
                  </div>
                  <h3 className="text-xl font-medium text-white mb-2">Aucun projet public lié</h3>
                  <p className="text-slate-400 max-w-sm mx-auto">
                    J'ai utilisé cette compétence principalement dans des projets confidentiels ou en entreprise. 
                    N'hésitez pas à demander à mon IA assistant pour plus de détails !
                  </p>
                </div>
              )}
            </div>
            
            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-700 bg-slate-800/50 flex justify-end">
                <button 
                  onClick={() => setSelectedSkill(null)}
                  className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Fermer
                </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Skills;