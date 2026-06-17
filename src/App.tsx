/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Route } from './types';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/shared/WhatsAppButton';

// Home Page Sections
import Hero from './components/sections/Hero';
import ProblemSolution from './components/sections/ProblemSolution';
import AboutRoberto from './components/sections/AboutRoberto';
import Services from './components/sections/Services';
import CaseHighlights from './components/sections/CaseHighlights';
import RoiTeaser from './components/sections/RoiTeaser';
import Testimonials from './components/sections/Testimonials';
import BlogPreview from './components/sections/BlogPreview';
import FinalCta from './components/sections/FinalCta';
import QuemEuSouPage from './components/pages/QuemEuSouPage';
import CasesPage from './components/pages/CasesPage';
import CalculadoraRoiPage from './components/pages/CalculadoraRoiPage';
import BlogPage from './components/pages/BlogPage';
import ContatoPage from './components/pages/ContatoPage';

// Icons for placeholders
import { Sparkles, Calendar, TrendingUp, Mail, ShieldAlert, ArrowLeft } from 'lucide-react';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<Route>('home');
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(null);

  const handleNavigate = (route: Route, param?: string) => {
    setCurrentRoute(route);
    if (route === 'blog' && param) {
      setSelectedArticleSlug(param);
    } else {
      setSelectedArticleSlug(null);
    }
  };

  return (
    <div className="bg-preto text-cinza-texto min-h-screen selection:bg-coral selection:text-branco font-sans relative">
      {/* Soft overlay lines & grain for movie aesthetics */}
      <div className="grain-overlay" />

      {/* Global Navigation Header */}
      <Navbar currentRoute={currentRoute} onNavigate={handleNavigate} />

      {/* Dynamic Client-side Route Presenter */}
      <main className="relative">
        {currentRoute === 'home' && (
          <div className="animate-fadeIn">
            <Hero onNavigate={handleNavigate} />
            <ProblemSolution />
            <AboutRoberto onNavigate={handleNavigate} />
            <Services onNavigate={handleNavigate} />
            <CaseHighlights onNavigate={handleNavigate} />
            <RoiTeaser onNavigate={handleNavigate} />
            <Testimonials />
            <BlogPreview onNavigate={handleNavigate} />
            <FinalCta />
          </div>
        )}

        {/* /quem-eu-sou Page */}
        {currentRoute === 'quem-eu-sou' && (
          <QuemEuSouPage onNavigate={handleNavigate} />
        )}

        {/* /cases Page */}
        {currentRoute === 'cases' && (
          <CasesPage onNavigate={handleNavigate} />
        )}

        {/* /calculadora-roi Page */}
        {currentRoute === 'calculadora-roi' && (
          <CalculadoraRoiPage onNavigate={handleNavigate} />
        )}

        {/* /blog Page */}
        {currentRoute === 'blog' && (
          <BlogPage 
            onNavigate={handleNavigate} 
            selectedArticleSlug={selectedArticleSlug} 
            setSelectedArticleSlug={setSelectedArticleSlug} 
          />
        )}

        {/* /contato Page */}
        {currentRoute === 'contato' && (
          <ContatoPage onNavigate={handleNavigate} />
        )}

        {/* /politica-de-privacidade Placeholder */}
        {currentRoute === 'politica-de-privacidade' && (
          <div className="pt-32 pb-24 md:pt-40 md:pb-32 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-vinho flex items-center justify-center border border-coral">
              <ShieldAlert className="w-7 h-7 text-coral" />
            </div>
            <h1 className="font-display font-black text-3xl sm:text-5xl text-branco tracking-tight">
              Política de Privacidade
            </h1>
            <p className="font-sans text-sm md:text-base text-cinza-texto leading-relaxed max-w-lg">
              Relação de coleta de cookies primários e proteção de dados LGPD da Mais Resultado conforme as melhores diretrizes jurídicas brasileiras.
            </p>
            <button 
              onClick={() => handleNavigate('home')}
              className="mt-6 flex items-center gap-2 bg-coral text-branco font-semibold px-6 py-3 rounded-full hover:bg-coral/90 transition-all cursor-pointer text-xs uppercase tracking-widest"
            >
              <ArrowLeft className="w-4 h-4" /> Voltar para Início
            </button>
          </div>
        )}

        {/* /termos Placeholder */}
        {currentRoute === 'termos' && (
          <div className="pt-32 pb-24 md:pt-40 md:pb-32 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-vinho flex items-center justify-center border border-coral">
              <ShieldAlert className="w-7 h-7 text-coral" />
            </div>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-branco tracking-tight">
              Termos de Uso
            </h1>
            <p className="font-sans text-sm md:text-base text-cinza-texto leading-relaxed max-w-lg">
              Regras corporativas, links de terceiros e direitos sobre dados coletados nos simuladores e formulários de agendamento Mais Resultado.
            </p>
            <button 
              onClick={() => handleNavigate('home')}
              className="mt-6 flex items-center gap-2 bg-coral text-branco font-semibold px-6 py-3 rounded-full hover:bg-coral/90 transition-all cursor-pointer text-xs uppercase tracking-widest"
            >
              <ArrowLeft className="w-4 h-4" /> Voltar para Início
            </button>
          </div>
        )}
      </main>

      {/* Persistent global floating priority action badge */}
      <WhatsAppButton />

      {/* Persistent global layout footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
