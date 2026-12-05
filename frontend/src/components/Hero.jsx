import { ArrowRight, BookOpen, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const format = [
  { icon: BookOpen, title: 'Aulas gravadas', detail: 'Estude no seu ritmo, no horário que funciona para você.' },
  { icon: MessageCircle, title: 'Acompanhamento individual', detail: 'Tire dúvidas com um mentor pelo WhatsApp ou em uma sessão agendada.' }
];

export default function Hero() {
  return (
    <section className="relative pt-16 pb-12 lg:pt-24 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-6xl text-white tracking-tight leading-[1.1]">
              Dê o próximo passo <span className="text-primary">na sua carreira.</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">Preparação independente para os exames da Scrum.org.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a href="#mentorias" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-dark font-bold hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                Conhecer Mentorias <ArrowRight aria-hidden="true" className="w-5 h-5" />
              </a>
              <Link to="/contato" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl border border-dark-border text-slate-200 font-semibold hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                Fale com um Mentor
              </Link>
            </div>
          </div>
          <div className="rounded-2xl bg-dark-card border border-dark-border px-5 py-4 sm:px-8 sm:py-6">
            <h2 className="pb-4 border-b border-dark-border text-sm font-semibold text-slate-300">Como funciona a mentoria</h2>
            <dl className="divide-y divide-dark-border">
              {format.map(({ icon: Icon, title, detail }) => (
                <div key={title} className="grid grid-cols-[auto_1fr] gap-x-4 py-4">
                  <Icon aria-hidden="true" className="row-span-2 w-5 h-5 mt-0.5 text-primary" />
                  <dt className="text-white font-semibold">{title}</dt>
                  <dd className="mt-1 text-sm text-slate-300 leading-relaxed">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
