/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Route } from '../../types';
import { 
  Calculator, 
  ArrowRight, 
  Sparkles, 
  Check, 
  TrendingUp, 
  Percent, 
  Building, 
  Flame, 
  ArrowUpRight, 
  Target, 
  HelpCircle 
} from 'lucide-react';

interface CalculadoraRoiPageProps {
  onNavigate: (route: Route) => void;
}

export default function CalculadoraRoiPage({ onNavigate }: CalculadoraRoiPageProps) {
  // Inputs fields states
  const [faturamento, setFaturamento] = useState<number>(30000);
  const [ticketMedio, setTicketMedio] = useState<number>(500);
  const [verbaTráfego, setVerbaTráfego] = useState<number>(5000);
  const [leadCost, setLeadCost] = useState<number>(8);
  const [conversionRate, setConversionRate] = useState<number>(1.5); // base in percentage

  // 1. Calculations - Standard Funnel Status
  const totalLeads = leadCost > 0 ? Math.floor(verbaTráfego / leadCost) : 0;
  const totalSales = Math.floor(totalLeads * (conversionRate / 100));
  const faturamentoGerado = totalSales * ticketMedio;
  const roiPretoNoBranco = verbaTráfego > 0 ? ((faturamentoGerado - verbaTráfego) / verbaTráfego) * 100 : 0;
  const lucroBrutoMídia = faturamentoGerado - verbaTráfego;

  // 2. Projections - Optimized Funnel under Roberto's Methodology
  // Roberto optimizes: -25% Leads Cost (better audience structure) & +50% higher Conversion Rate (commercial playbooks)
  const optLeadCost = Number((leadCost * 0.75).toFixed(2));
  const optLeads = optLeadCost > 0 ? Math.floor(verbaTráfego / optLeadCost) : 0;
  const optConversionRate = Number((conversionRate * 1.5).toFixed(2));
  const optTotalSales = Math.floor(optLeads * (optConversionRate / 100));
  const optFaturamento = optTotalSales * ticketMedio;
  const optRoi = verbaTráfego > 0 ? ((optFaturamento - verbaTráfego) / verbaTráfego) * 100 : 0;
  const optLucro = optFaturamento - verbaTráfego;
  const ganhoExcedente = optFaturamento - faturamentoGerado;

  const handleCta = () => {
    onNavigate('contato');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-preto text-cinza-texto min-h-screen pt-28 pb-20 relative overflow-hidden">
      
      {/* Decorative vector assets */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-vinho/15 via-transparent to-transparent pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] rounded-full bg-coral/5 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* EDITORIAL HEADER */}
        <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center gap-4">
          <span className="text-xs font-mono text-coral uppercase tracking-widest bg-vinho/30 border border-vinho/55 px-3 py-1 rounded-full">
            AUDITORIA MATEMÁTICA
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl text-branco tracking-tight uppercase">
            Simulador avançado de <br className="hidden sm:inline" />
            <span className="font-extrabold text-coral italic border-b-2 border-coral">
              Retorno sobre Anúncios
            </span>
          </h1>
          <p className="font-sans text-sm md:text-base text-cinza-texto leading-relaxed">
            Menos oba-oba conceitual e mais matemática de verdade. Insira os dados reais da sua operação abaixo para entender quantos leads e vendas você precisa gerar para equilibrar suas taxas de faturamento líquidas.
          </p>
        </div>

        {/* CALCULATOR MAIN PLATFORM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          
          {/* Left panel - Controllers (7 cols) */}
          <div className="lg:col-span-7 bg-[#050203]/90 p-6 md:p-8 rounded-3xl border border-vinho/30 shadow-2xl space-y-6">
            <div className="flex items-center gap-2 pb-4 border-b border-vinho/20">
              <Calculator className="w-5 h-5 text-coral" />
              <h3 className="font-display font-bold text-branco text-sm uppercase tracking-wider">Métricas de Entrada</h3>
            </div>

            {/* Metric 1 - Faturamento Estimado Atual */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-display font-medium text-branco uppercase tracking-wide flex items-center gap-1.5">
                  Faturamento Atual Médio (Mensal)
                </span>
                <span className="font-mono text-coral font-bold text-sm">
                  {faturamento.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
              <input 
                type="range" 
                min="5000" 
                max="500000" 
                step="5000"
                value={faturamento}
                onChange={(e) => setFaturamento(Number(e.target.value))}
                className="w-full h-1 bg-vinho/40 rounded-lg appearance-none cursor-pointer accent-coral"
              />
            </div>

            {/* Metric 2 - Verba de Anúncios */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-display font-medium text-branco uppercase tracking-wide flex items-center gap-1.5">
                  Verba Mensal Separada para Anúncios
                </span>
                <span className="font-mono text-coral font-bold text-sm">
                  {verbaTráfego.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
              <input 
                type="range" 
                min="1000" 
                max="50000" 
                step="500"
                value={verbaTráfego}
                onChange={(e) => setVerbaTráfego(Number(e.target.value))}
                className="w-full h-1 bg-vinho/40 rounded-lg appearance-none cursor-pointer accent-coral"
              />
            </div>

            {/* Metric 3 - Ticket Medio */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-display font-medium text-branco uppercase tracking-wide flex items-center gap-1.5">
                  Ticket Médio de Venda Comercial
                </span>
                <span className="font-mono text-coral font-bold text-sm">
                  {ticketMedio.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
              <input 
                type="range" 
                min="50" 
                max="10000" 
                step="50"
                value={ticketMedio}
                onChange={(e) => setTicketMedio(Number(e.target.value))}
                className="w-full h-1 bg-vinho/40 rounded-lg appearance-none cursor-pointer accent-coral"
              />
            </div>

            {/* Double controllers (Lead cost & conversion percent) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-vinho/20">
              
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-display font-medium text-branco uppercase tracking-wide">Custo por Lead (CPL)</span>
                  <span className="font-mono text-coral font-bold text-xs">R$ {leadCost}</span>
                </div>
                <input 
                  type="range" 
                  min="2" 
                  max="40" 
                  step="0.5"
                  value={leadCost}
                  onChange={(e) => setLeadCost(Number(e.target.value))}
                  className="w-full h-1 bg-vinho/40 rounded-lg appearance-none cursor-pointer accent-coral"
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-display font-medium text-branco uppercase tracking-wide">Conversão de Leads (%)</span>
                  <span className="font-mono text-coral font-bold text-xs">{conversionRate}%</span>
                </div>
                <input 
                  type="range" 
                  min="0.1" 
                  max="10" 
                  step="0.1"
                  value={conversionRate}
                  onChange={(e) => setConversionRate(Number(e.target.value))}
                  className="w-full h-1 bg-vinho/40 rounded-lg appearance-none cursor-pointer accent-coral"
                />
              </div>

            </div>

            {/* Tip overlay */}
            <div className="p-4 rounded-xl bg-vinho/10 border border-vinho/35 text-[11px] text-cinza-texto/70 leading-relaxed">
              <strong>Como otimizar:</strong> Para melhorar o ROI real de anúncios, você pode focar em reduzir o custo do Lead com públicos de alto padrão refinados, ou aumentar a taxa de conversão final treinando o seu comercial pelo WhatsApp.
            </div>

          </div>

          {/* Right panel - Dynamic Projections (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Standard Funnel Card */}
            <div className="bg-[#050203] p-6 rounded-3xl border border-vinho/35">
              <span className="text-[10px] font-mono text-cinza-texto/50 uppercase tracking-widest block mb-4">
                [Cenário 1] Funil Estimado Atual
              </span>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-vinho/20">
                  <span className="text-xs text-cinza-texto/70">Leads Estimados:</span>
                  <span className="text-xs font-mono text-branco font-bold">{totalLeads} contatos</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-vinho/20">
                  <span className="text-xs text-cinza-texto/70">Vendas Estimadas:</span>
                  <span className="text-xs font-mono text-branco font-bold">{totalSales} vendas</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-vinho/20">
                  <span className="text-xs text-cinza-texto/70">Faturamento Bruto:</span>
                  <span className="text-xs font-mono text-branco font-bold">
                    {faturamentoGerado.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs text-coral font-bold">Retorno Líquido Médio (ROI):</span>
                  <span className={`text-xs font-mono font-bold ${lucroBrutoMídia >= 0 ? 'text-emerald-400' : 'text-coral'}`}>
                    {roiPretoNoBranco.toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Optimized Funnel Card (Roberto Moreira Methodology) */}
            <div className="bg-gradient-to-br from-[#2B0A0E]/60 to-preto p-6 rounded-3xl border-2 border-coral shadow-xl relative overflow-hidden">
              <div className="absolute top-1 right-2 flex items-center gap-1 bg-coral text-branco px-2.5 py-0.5 rounded-full text-[8px] font-mono uppercase tracking-widest">
                <Sparkles className="w-2.5 h-2.5" /> Métodos de Growth
              </div>

              <span className="text-[10px] font-mono text-coral font-bold uppercase tracking-widest block mb-4">
                [Cenário 2] Métodos Focados Mais Resultado
              </span>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-coral/20">
                  <span className="text-xs text-cinza-texto">Custo por Lead Otimizado (-25%):</span>
                  <span className="text-xs font-mono text-branco font-bold">R$ {optLeadCost}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-coral/20">
                  <span className="text-xs text-cinza-texto">Taxa de Conversão (+50%):</span>
                  <span className="text-xs font-mono text-white font-bold">{optConversionRate}%</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-coral/20">
                  <span className="text-xs text-cinza-texto">Faturamento Estimado:</span>
                  <span className="text-xs font-mono text-white font-bold text-lg">
                    {optFaturamento.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs text-emerald-400 font-bold">Lucro Extra Gerado:</span>
                  <span className="text-sm font-mono text-emerald-400 font-black">
                    +{(ganhoExcedente).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* BOTTOM METRIC CARD & NARRATIVE FOR CALL-TO-ACTION */}
        <section className="bg-gradient-to-b from-[#1C0609] via-preto to-[#050203] border border-vinho/45 p-8 rounded-3xl md:p-12 text-center flex flex-col items-center gap-6">
          <div className="w-12 h-12 rounded-full bg-coral/10 border border-coral flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-coral" />
          </div>

          <h3 className="font-display font-black text-2xl sm:text-3xl text-branco tracking-tight leading-tight uppercase">
            Quantos concorrentes estão medindo isso hoje?
          </h3>
          <p className="font-sans text-xs sm:text-sm text-cinza-texto leading-relaxed max-w-xl">
            Praticamente nenhum. A maioria das pequenas e médias empresas gasta dinheiro no tráfego cega por métricas de likes rápidos. Ativando nossa assessoria, cada sprint mensal é focado em elevar estas métricas reais na planilha.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md pt-4">
            <button
              onClick={handleCta}
              className="flex-1 flex items-center justify-center gap-2 bg-coral text-branco font-semibold text-xs uppercase tracking-widest py-4 rounded-full hover:bg-coral/90 transition-all cursor-pointer shadow-lg"
            >
              Explicar Meu Funil ao Roberto
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="https://wa.me/5521970138383?text=Ol%C3%A1%20Roberto,%20simulei%20lucros%20no%20seu%20site%20e%20quero%20conversar%20sobre%20meu%20faturamento."
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 border border-vinho text-cinza-texto hover:text-branco font-semibold text-xs uppercase tracking-widest py-4 rounded-full hover:bg-vinho/20 transition-all"
            >
              Falar Direto no WhatsApp
            </a>
          </div>
        </section>

      </div>

    </div>
  );
}
