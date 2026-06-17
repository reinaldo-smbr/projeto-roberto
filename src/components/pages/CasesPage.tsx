/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Route, CaseHighlight } from '../../types';
import { CASE_HIGHLIGHTS } from '../../data';
import { 
  ArrowRight, 
  TrendingUp, 
  BadgeCheck, 
  ExternalLink, 
  Lightbulb, 
  ShieldCheck, 
  Search, 
  Cpu, 
  Sparkles, 
  ArrowUpRight 
} from 'lucide-react';

interface CasesPageProps {
  onNavigate: (route: Route) => void;
}

export default function CasesPage({ onNavigate }: CasesPageProps) {
  const [selectedCase, setSelectedCase] = useState<CaseHighlight | null>(null);
  const [filterSegment, setFilterSegment] = useState<string>('todos');

  // Dynamically get unique segments for filters
  const segments = ['todos', ...Array.from(new Set(CASE_HIGHLIGHTS.map(c => c.segment)))];

  const filteredCases = filterSegment === 'todos' 
    ? CASE_HIGHLIGHTS 
    : CASE_HIGHLIGHTS.filter(c => c.segment === filterSegment);

  const handleCtaClick = () => {
    onNavigate('contato');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-preto text-cinza-texto min-h-screen pt-28 pb-20 relative overflow-hidden">
      
      {/* Decorative backgrounds */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-vinho/15 via-transparent to-transparent pointer-events-none -z-10" />
      <div className="absolute top-1/4 right-10 w-[350px] h-[350px] rounded-full bg-coral/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* HEADER SECTION */}
        <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center gap-4">
          <span className="text-xs font-mono text-coral uppercase tracking-widest bg-vinho/30 border border-vinho/55 px-3 py-1 rounded-full">
            AUDITORIA E DADOS
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl text-branco tracking-tight uppercase">
            Bastidores de quem <br className="hidden sm:inline" />
            <span className="font-extrabold text-coral italic border-b-2 border-coral">
              vende de verdade.
            </span>
          </h1>
          <p className="font-sans text-sm md:text-base text-cinza-texto leading-relaxed">
            Nós não inventamos números bonitos ou mostramos capturas de tela descontextualizadas de curtidas. Aqui estão as métricas diretas de faturamento, redução de CAC corporativo e retorno líquido real de nossos clientes.
          </p>
        </div>

        {/* INTERACTIVE FILTERS */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {segments.map((seg) => (
            <button
              key={seg}
              onClick={() => setFilterSegment(seg)}
              className={`px-5 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                filterSegment === seg 
                  ? 'bg-coral text-branco border border-coral shadow-lg shadow-coral/15'
                  : 'bg-vinho/20 text-cinza-texto/80 border border-vinho/40 hover:border-coral/50 hover:text-branco'
              }`}
            >
              {seg === 'todos' ? 'Todos os Setores' : seg}
            </button>
          ))}
        </div>

        {/* CASES DYNAMIC LIST/GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {filteredCases.map((c, index) => (
            <motion.div
              layout
              key={c.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-b from-[#150406] to-preto border border-vinho/40 rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:border-coral/45 transition-all group shadow-xl relative overflow-hidden"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-mono text-coral/80 bg-coral/10 border border-coral/30 px-3 py-1 rounded-full uppercase tracking-wider">
                    {c.segment}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-vinho/30 border border-vinho flex items-center justify-center">
                    <BadgeCheck className="w-4 h-4 text-coral" />
                  </div>
                </div>

                <div className="mb-6">
                  <span className="text-3xl md:text-4xl font-display font-black text-branco leading-none block">
                    {c.metricValue}
                  </span>
                  <span className="text-xs text-coral font-mono uppercase tracking-widest mt-1 block">
                    {c.metricLabel}
                  </span>
                </div>

                <div className="border-t border-vinho/30 pt-4 mb-4">
                  <h3 className="font-display font-bold text-branco text-sm block tracking-wide uppercase">
                    {c.client}
                  </h3>
                  <p className="text-[11px] font-mono text-cinza-texto/60 uppercase tracking-widest mt-1">
                    {c.title}
                  </p>
                </div>

                <p className="text-xs md:text-sm text-cinza-texto/85 leading-relaxed">
                  {c.brief}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-vinho/20 flex items-center justify-between">
                <button
                  onClick={() => setSelectedCase(c)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-coral hover:text-branco transition-colors uppercase tracking-widest font-bold cursor-pointer"
                >
                  Ler Estudo de Caso
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[10px] font-mono text-cinza-texto/30">Métrica Auditada</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CASE MODAL / DETAILED OVERVIEW */}
        <AnimatePresence>
          {selectedCase && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-preto/95 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-gradient-to-tr from-[#1A0609] to-[#0A0A0A] border-2 border-coral/50 rounded-3xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCase(null)}
                  className="absolute top-4 right-4 text-xs font-mono text-cinza-texto/60 hover:text-branco border border-vinho/40 bg-vinho/30 hover:border-coral px-3 py-1.5 rounded-full cursor-pointer transition-colors"
                >
                  Fechar [ESC]
                </button>

                <div className="flex items-center gap-2 text-coral/80 font-mono text-[10px] uppercase tracking-widest mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  Estudo de Caso Estruturado
                </div>

                <h2 className="font-display font-black text-2xl sm:text-3xl text-branco tracking-tight uppercase mb-2">
                  {selectedCase.client}
                </h2>
                <span className="text-xs font-mono text-coral block mb-6 uppercase tracking-wider">
                  {selectedCase.segment} • {selectedCase.title}
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 pt-4 border-t border-vinho/30">
                  <div className="bg-coral/10 border border-coral/20 p-4 rounded-xl">
                    <span className="text-[10px] font-mono text-coral/80 uppercase">Retorno Registrado</span>
                    <span className="text-2xl font-display font-extrabold text-branco mt-1 block">
                      {selectedCase.metricValue}
                    </span>
                  </div>
                  <div className="bg-vinho/10 border border-vinho/30 p-4 rounded-xl">
                    <span className="text-[10px] font-mono text-cinza-texto/60 uppercase">Metodologia Aplicada</span>
                    <span className="text-xs font-sans font-semibold text-branco mt-2.5 block uppercase tracking-wide">
                      Otimização de Funil Nativa
                    </span>
                  </div>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-cinza-texto leading-relaxed">
                  <h4 className="font-display font-bold text-branco uppercase tracking-wide text-xs">A História do Crescimento:</h4>
                  <p>{selectedCase.fullStory || selectedCase.brief}</p>
                  
                  <blockquote className="border-l-2 border-coral pl-4 italic text-xs text-cinza-texto/70 mt-4">
                    "Mudamos o foco de likes artificiais para o pipeline de faturamento operacional."
                  </blockquote>
                </div>

                <div className="mt-8 pt-6 border-t border-vinho/30 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      setSelectedCase(null);
                      handleCtaClick();
                    }}
                    className="flex-1 flex items-center justify-center gap-2 bg-coral text-branco font-semibold text-xs px-6 py-4 rounded-full hover:bg-coral/90 transition-all cursor-pointer"
                  >
                    Quero Resultados Iguais na Minha Empresa
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSelectedCase(null)}
                    className="flex-1 flex items-center justify-center gap-2 border border-vinho text-cinza-texto hover:text-branco font-semibold text-xs px-6 py-4 rounded-full hover:bg-vinho/20 transition-all cursor-pointer"
                  >
                    Voltar para Lista
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* NARRATIVE SECTION: "O que dizem sobre nosso trabalho" */}
        <section className="py-16 md:py-24 bg-[#0F0305]/40 border border-vinho/40 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-4 flex flex-col gap-3">
              <span className="text-xs font-mono text-coral uppercase tracking-widest">TRANSPARÊNCIA CORPORATIVA</span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-branco leading-tight">
                Como auditamos os nossos números?
              </h3>
              <p className="font-sans text-xs sm:text-sm text-cinza-texto/80 leading-relaxed">
                Toda campanha configurada sob a consultoria Mais Resultado é vinculada diretamente a um software CRM auditado de forma semanal pelo financeiro do proprietário da conta de anúncios.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-preto p-5 rounded-2xl border border-vinho/20">
                <h4 className="font-display font-medium text-branco text-sm uppercase tracking-wider mb-2">Sem Duplicidade</h4>
                <p className="text-xs text-cinza-texto/70 leading-relaxed">
                  Evitamos contagens duplicadas utilizando IDs unificados de transação bancária ou envio do lead direto na base do CRM de destino.
                </p>
              </div>
              <div className="bg-preto p-5 rounded-2xl border border-vinho/20">
                <h4 className="font-display font-medium text-branco text-sm uppercase tracking-wider mb-2">Métricas de Contribuição</h4>
                <p className="text-xs text-cinza-texto/70 leading-relaxed">
                  Medimos a exata margem líquida agregada após o desconto dos investimentos de anúncios para encontrar a real contribuição.
                </p>
              </div>
            </div>

          </div>
        </section>

      </div>

    </div>
  );
}
