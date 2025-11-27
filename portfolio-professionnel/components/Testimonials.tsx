import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import RevealOnScroll from './RevealOnScroll';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ce qu'ils disent de moi
            </h2>
            <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full"></div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <RevealOnScroll key={testimonial.id} delay={index * 150}>
              <div 
                className="bg-slate-950 p-8 rounded-2xl border border-slate-800 relative group hover:border-purple-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/5 hover:-translate-y-2 h-full"
              >
                <div className="absolute top-6 right-8 text-slate-800 group-hover:text-purple-500/20 transition-colors duration-500">
                  <Quote className="w-10 h-10" />
                </div>

                <p className="text-slate-300 mb-8 leading-relaxed relative z-10 italic">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <img 
                    src={testimonial.avatarUrl} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full border-2 border-slate-800 group-hover:border-purple-500/50 transition-colors"
                  />
                  <div>
                    <h4 className="font-bold text-white group-hover:text-purple-400 transition-colors">{testimonial.name}</h4>
                    <p className="text-sm text-slate-500">
                      {testimonial.role}, <span className="text-purple-400">{testimonial.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;