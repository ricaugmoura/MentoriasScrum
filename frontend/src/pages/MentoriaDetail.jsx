import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft, MessageCircle, ShieldAlert } from 'lucide-react';
import { coursesData } from '../data/courses';
import { mentors } from '../data/mentors';

const MentoriaDetail = () => {
  const { slug } = useParams();
  const course = Object.hasOwn(coursesData, slug) ? coursesData[slug] : null;
  const courseMentors = mentors.filter((mentor) => mentor.courseSlugs.includes(slug));

  useEffect(() => {
    if (course) {
      document.title = `Mentoria ${course.title.replace('\n', ' ')}${course.subtitle ? ` | ${course.subtitle}` : ''} - Mentorias Scrum`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', course.description);
      }
    }
    return () => {
      // Restore default title on unmount
      document.title = 'Mentorias Scrum | Preparatórios para Certificação Ágil';
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', 'Preparatórios independentes com aulas gravadas e acompanhamento individual.');
      }
    };
  }, [course]);

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <ShieldAlert className="w-16 h-16 text-primary mx-auto" />
        <h1 className="text-2xl font-bold text-white">Preparatório não encontrado</h1>
        <p className="text-slate-400">A mentoria solicitada não existe ou foi removida.</p>
        <Link to="/" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-dark font-bold">
          <ArrowLeft className="w-5 h-5" /> Voltar ao Início
        </Link>
      </div>
    );
  }

  return (
    <section className="py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back link */}
        <Link to="/#mentorias" className="inline-flex items-center gap-2 text-slate-400 hover:text-primary transition-colors mb-8 font-semibold text-sm">
          <ArrowLeft className="w-4 h-4" /> Voltar aos preparatórios
        </Link>

        {/* Course Header Hero card */}
        <div className="p-8 sm:p-12 rounded-3xl bg-dark-card border border-dark-border mb-12">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {course.shield && (
              <img 
                src={course.shield} 
                alt={`Escudo ${course.title.replace('\n', ' ')}`} 
                className="w-24 h-24 sm:w-32 sm:h-32 object-contain flex-shrink-0"
              />
            )}
            <div className="flex-grow space-y-6 text-center md:text-left">
              {course.subtitle && (
                <span className="inline-block px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-xs font-bold text-primary uppercase tracking-wider">
                  {course.subtitle}
                </span>
              )}
              <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight whitespace-pre-line">
                {course.title}
              </h1>
            

            {/* Direct CTA */}
            <div className="pt-4">
              <a
                href={`https://wa.me/5511957318784?text=${encodeURIComponent(course.whatsappMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-emerald-500 text-dark font-extrabold text-base hover:bg-emerald-600 active:scale-[0.98] transition-all cursor-pointer shadow-lg shadow-emerald-500/10"
              >
                <MessageCircle className="w-5 h-5" />
                Consultar investimento pelo WhatsApp
              </a>
            </div>

          </div>
        </div>
      </div>

        {/* Content Breakdown grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Syllabus Outline Column */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-display font-extrabold text-2xl text-white">Sobre o preparatório</h2>
            
            <div className="p-6 rounded-2xl bg-dark-card border border-dark-border/80">
              <div className="space-y-3 text-slate-300 leading-relaxed"><p>{course.description}</p><p><strong className="text-white">Para quem:</strong> {course.audience}.</p></div>
            </div>

            {/* Direct CTA under Syllabus */}
            <div className="pt-6">
              <a
                href={`https://wa.me/5511957318784?text=${encodeURIComponent(course.whatsappMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-emerald-500 text-dark font-extrabold text-base hover:bg-emerald-600 active:scale-[0.98] transition-all cursor-pointer shadow-lg shadow-emerald-500/10"
              >
                <MessageCircle className="w-5 h-5" />
                Consultar investimento pelo WhatsApp
              </a>
            </div>
          </div>

          {/* Differential list sidebar */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* O que está incluso? Card */}
            <div className="p-6 rounded-2xl bg-dark-card/50 border border-dark-border/80 space-y-6">
              <h3 className="font-display font-bold text-lg text-white border-b border-dark-border/60 pb-3">O que está incluso?</h3>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Aulas gravadas para estudar no seu ritmo.</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Acompanhamento individual pelo WhatsApp.</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Preparação independente para o exame.</span>
                </li>
              </ul>
            </div>

            {/* Como funciona Card */}
            <div className="p-6 rounded-2xl bg-dark-card/50 border border-dark-border/80 space-y-6">
              <h3 className="font-display font-bold text-lg text-white border-b border-dark-border/60 pb-3">Como funciona</h3>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Acesso às aulas gravadas sob demanda.</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Acompanhamento individual pelo WhatsApp.</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Sessão individual agendada para tirar dúvidas.</span>
                </li>
              </ul>
              {courseMentors.length > 0 && (
                <p className="text-sm text-slate-300"><strong className="text-white">Mentoria:</strong> {courseMentors.map((mentor) => mentor.name).join(' e ')}.</p>
              )}
              <Link to="/#mentores" className="inline-block text-sm font-semibold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">Conheça os mentores</Link>
            </div>

            {/* Disclaimer */}
            <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 text-center">
              <p className="text-xs text-amber-500/80 font-medium">
                Este preparatório é independente e não é um treinamento oficial da Scrum.org.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default MentoriaDetail;
