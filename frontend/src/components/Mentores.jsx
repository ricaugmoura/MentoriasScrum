import React from 'react';
import { Award, Briefcase, Users, Star } from 'lucide-react';

import { mentors } from '../data/mentors';

const Mentores = () => {
  return (
    <section id="mentores" className="scroll-mt-24 relative pt-8 pb-8 lg:pt-10 lg:pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            Nossos <span className="text-primary">Mentores</span>
          </h2>
          <p className="text-slate-400 leading-relaxed">
            Conheça os profissionais que orientam seus estudos e ajudam a tirar dúvidas durante a preparação.
          </p>
        </div>

        {/* Mentor Presentation */}
        {mentors.map((mentor, index) => (
          <div 
            key={index}
            className="p-8 lg:p-12 rounded-3xl bg-dark-card/50 border border-dark-border/80 backdrop-blur-sm shadow-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Mentor Avatar & Stats */}
              <div className="lg:col-span-4 flex flex-col items-center text-center space-y-6">
                <div className="relative p-1.5 rounded-full border-2 border-primary bg-dark/40 overflow-hidden shadow-lg shadow-primary/10">
                  <img 
                    src={mentor.avatar} 
                    alt={mentor.name} 
                    className="w-48 h-48 rounded-full object-cover"
                  />
                  <div className="absolute bottom-2 right-2 p-2 rounded-full bg-emerald-500 text-dark border border-dark-card shadow">
                    <Star className="w-5 h-5 fill-dark" />
                  </div>
                </div>
                
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-white tracking-tight">{mentor.name}</h3>
                  <p className="text-sm font-semibold text-primary">{mentor.role}</p>
                </div>

                {/* Micro stats inside image column */}
                <div className="flex flex-wrap justify-center gap-6 w-full pt-4 border-t border-dark-border/40 font-sans">
                  {mentor.stats.map((st, i) => (
                    <div key={i} className="text-center">
                      <p className="text-lg font-extrabold text-white">{st.val}</p>
                      <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{st.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mentor Bio & Certifications list */}
              <div className="lg:col-span-8 space-y-6">
                <div className="space-y-3">
                  <h4 className="text-lg font-bold text-white flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-primary" />
                    Sobre o Mentor
                  </h4>
                  <p className="text-slate-300 leading-relaxed text-base whitespace-pre-line">
                    {mentor.bio}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-dark-border/40">
                  <h4 className="text-lg font-bold text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    Preparatórios que acompanha
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    {mentor.certifications.map((cert, i) => (
                      <div 
                        key={i} 
                        className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-dark-card border border-dark-border text-slate-300 font-semibold"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Mentores;
