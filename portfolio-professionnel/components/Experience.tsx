import React from 'react';
import { Briefcase, Calendar, GraduationCap, Heart } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../constants';
import RevealOnScroll from './RevealOnScroll';

const Experience: React.FC = () => {
  const getTypeConfig = (type: string) => {
    switch (type) {
      case 'education':
        return { color: 'emerald', label: '🎓 Formation', icon: GraduationCap };
      case 'volunteer':
        return { color: 'amber', label: '🤝 Bénévolat', icon: Heart };
      default:
        return { color: 'indigo', label: '💼 Expérience', icon: Briefcase };
    }
  };

  return (
    <section id="experience" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-900/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Mon Parcours
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
            <div className="flex justify-center gap-6 mt-6 flex-wrap">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                <span className="text-slate-400">Expérience</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-slate-400">Formation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <span className="text-slate-400">Bénévolat</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 h-full w-0.5 bg-slate-800"></div>

          <div className="space-y-12">
            {EXPERIENCE_TIMELINE.map((item, index) => {
              const typeConfig = getTypeConfig(item.type);
              const colorClasses = {
                indigo: {
                  border: 'border-indigo-500 group-hover:border-purple-500',
                  shadow: 'shadow-[0_0_10px_rgba(99,102,241,0.5)]',
                  hoverBorder: 'hover:border-indigo-500/30 hover:shadow-indigo-500/5',
                  badge: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
                  dateBadge: 'text-indigo-400',
                  company: 'text-purple-400',
                  tag: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/10 hover:bg-indigo-500/20'
                },
                emerald: {
                  border: 'border-emerald-500 group-hover:border-emerald-400',
                  shadow: 'shadow-[0_0_10px_rgba(16,185,129,0.5)]',
                  hoverBorder: 'hover:border-emerald-500/30 hover:shadow-emerald-500/5',
                  badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
                  dateBadge: 'text-emerald-400',
                  company: 'text-emerald-400',
                  tag: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/10 hover:bg-emerald-500/20'
                },
                amber: {
                  border: 'border-amber-500 group-hover:border-amber-400',
                  shadow: 'shadow-[0_0_10px_rgba(245,158,11,0.5)]',
                  hoverBorder: 'hover:border-amber-500/30 hover:shadow-amber-500/5',
                  badge: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
                  dateBadge: 'text-amber-400',
                  company: 'text-amber-400',
                  tag: 'bg-amber-500/10 text-amber-300 border-amber-500/10 hover:bg-amber-500/20'
                }
              };
              const colors = colorClasses[typeConfig.color as keyof typeof colorClasses];
              const IconComponent = typeConfig.icon;
              
              return (
              <RevealOnScroll key={item.id} delay={index * 100}>
                <div className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center justify-between group`}>
                  
                  {/* Timeline Dot */}
                  <div className={`absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-slate-950 border-4 ${colors.border} rounded-full z-20 group-hover:scale-150 transition-all duration-300 ${colors.shadow}`}></div>
                  
                  {/* Content Card */}
                  <div className="w-full md:w-[45%] pl-8 md:pl-0">
                    <div className={`bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-6 rounded-2xl ${colors.hoverBorder} transition-all duration-300 hover:shadow-xl relative hover:-translate-y-1 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                      
                      {/* Type Badge */}
                      <div className={`absolute -top-3 ${index % 2 === 0 ? 'left-4' : 'left-4 md:right-4 md:left-auto'} px-3 py-1 rounded-full text-xs font-semibold ${colors.badge} border`}>
                        {typeConfig.label}
                      </div>
                      
                      {/* Date Badge */}
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 ${colors.dateBadge} text-xs font-semibold mb-4 border border-slate-700 mt-2 ${index % 2 === 0 ? 'float-left' : 'float-left md:float-right'}`}>
                        <Calendar className="w-3 h-3" />
                        {item.period}
                      </div>
                      
                      {/* Clear float */}
                      <div className="clear-both"></div>

                      <h3 className="text-xl font-bold text-white mb-1">{item.role}</h3>
                      <div className={`flex items-center gap-2 text-slate-400 mb-4 ${index % 2 === 0 ? 'justify-start' : 'justify-start md:justify-end'}`}>
                        <IconComponent className="w-4 h-4" />
                        <span className={`font-medium ${colors.company}`}>{item.company}</span>
                      </div>
                      
                      <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                        {item.description}
                      </p>

                      <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'justify-start' : 'justify-start md:justify-end'}`}>
                        {item.technologies.map((tech) => (
                          <span key={tech} className={`text-xs px-2 py-1 rounded ${colors.tag} border transition-colors`}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            )})}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;