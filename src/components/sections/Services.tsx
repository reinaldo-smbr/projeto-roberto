/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Target, TrendingUp, CheckCircle2, ArrowUpRight, ShieldAlert, Award } from 'lucide-react';
import { Route } from '../../types';

interface ServicesProps {
  onNavigate: (route: Route) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  
  const handleCtaClick = () => {
    onNavigate('contato');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-preto py-24 md:py-32 border-t border-vinho/20 relative">
      <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-vinho/10 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24 flex flex-col items-center gap-4">
          <span className="text-xs font-mono text-coral uppercase tracking-widest bg-vinho/30 border border-vinho/55 px-3 py-1 rounded-full">
            NOSSAS SOLUÇÕES
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-branco tracking-tight leading-tight">
            Selecione a engrenagem certa para o <br />
            <span className="text-coral">momento atual da sua empresa</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-cinza-texto leading-relaxed">
            Nossos processos são divididos em duas grandes metodologias claras. Sem promessas fantasiosas, escolhemos as ferramentas adequadas para a saúde atual do seu caixa.
          </p>
        </div>

        {/* 2 Big ICP-specific Choice Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          
          {/* Service 1: Venda Já (Foco Segmento A - <100K) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-[#1A0608] to-preto border border-vinho/40 rounded-3xl p-8 md:p-10 flex flex-col justify-between hover:border-coral/30 hover:shadow-xl hover:shadow-coral/5 transition-all duration-300 relative"
          >
            <div>
              <div className="flex items-center justify-between mb-8 border-b border-vinho/30 pb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-coral/10 border border-coral/30 flex items-center justify-center">
                    <Target className="w-6 h-6 text-coral" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-branco text-xl uppercase tracking-tight">Metodologia: Venda Já</h3>
                    <p className="text-xs text-cinza-texto/50 font-mono">Para empresas faturando até R$ 100k/mês</p>
                  </div>
                </div>
              </div>

              <p className="font-sans text-sm text-cinza-texto leading-relaxed mb-8">
                Desenvolvemos canais diretos de captação simples, rápidos e de alta conversão. Voltado para o empresário que necessita de resultados rápidos e não quer contratos longos ou termos técnicos difíceis. Foco nos canais imediatos de vendas direct-to-consumer ou B2B regional.
              </p>

              {/* Step checklist */}
              <div className="flex flex-col gap-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-coral mt-1 shrink-0" />
                  <div>
                    <strong className="text-branco text-xs uppercase tracking-wide">Funil pelo WhatsApp Direto</strong>
                    <p className="text-xs text-cinza-texto/75">Atraímos o cliente certo e entregamos o contato qualificado direto no WhatsApp da sua equipe.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-coral mt-1 shrink-0" />
                  <div>
                    <strong className="text-branco text-xs uppercase tracking-wide">Páginas de Alta Conversão</strong>
                    <p className="text-xs text-cinza-texto/75">Criação de landing pages rápidas, otimizadas para celulares que convertem cliques em clientes reais.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-coral mt-1 shrink-0" />
                  <div>
                    <strong className="text-branco text-xs uppercase tracking-wide">Campanhas Locais Claras</strong>
                    <p className="text-xs text-cinza-texto/75">Tráfego pago no Google Maps, Instagram e Youtube focado na sua região, bairro ou estado.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-vinho/30 pt-6 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <span className="text-[10px] font-mono text-cinza-texto/40 uppercase block">Modelo Operacional</span>
                <span className="text-xs text-branco font-semibold uppercase tracking-wider block mt-0.5">Rápido • Sem Contratos Longos</span>
              </div>
              <button
                onClick={handleCtaClick}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-coral text-branco font-semibold text-xs px-6 py-3.5 rounded-full hover:bg-coral/90 transition-all cursor-pointer"
              >
                Ativar Canal Venda Já
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Service 2: ROI & Growth (Foco Segmento B - >100K) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-[#2B0A0E]/30 to-preto border-2 border-vinho/60 rounded-3xl p-8 md:p-10 flex flex-col justify-between hover:border-coral/50 hover:shadow-2xl transition-all duration-300 relative"
          >
            <div className="absolute top-4 right-4 bg-coral/10 text-coral text-[9px] font-mono tracking-widest px-3 py-1 rounded-full uppercase border border-coral/30">
              Corporate / Elite
            </div>

            <div>
              <div className="flex items-center justify-between mb-8 border-b border-vinho/30 pb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-coral/10 border border-coral/30 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-coral" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-branco text-xl uppercase tracking-tight">Estratégia: ROI & Growth</h3>
                    <p className="text-xs text-coral font-mono">Para empresas faturamento &gt; R$ 100k/mês</p>
                  </div>
                </div>
              </div>

              <p className="font-sans text-sm text-cinza-texto leading-relaxed mb-8">
                Governança, métricas e estruturação corporativa sob medida. Desenhado para CEOs, Diretores de Operações e Heads de Marketing que exigem previsibilidade, relatórios auditáveis com CAC/LTV reais, implantações de OKRs semanais e relatórios detalhados.
              </p>

              {/* Step checklist */}
              <div className="flex flex-col gap-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-coral mt-1 shrink-0" />
                  <div>
                    <strong className="text-branco text-xs uppercase tracking-wide">Auditoria Geral e Dashboards de Lucro</strong>
                    <p className="text-xs text-cinza-texto/75">Criação de painéis unificados que puxam custos, taxas de estorno e margens reais automaticamente.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-coral mt-1 shrink-0" />
                  <div>
                    <strong className="text-branco text-xs uppercase tracking-wide">Otimização de LTV e Retenção</strong>
                    <p className="text-xs text-cinza-texto/75">Redefinição de esteira de ofertas, automação de pós-venda por cohort e campanhas para base inativa.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-coral mt-1 shrink-0" />
                  <div>
                    <strong className="text-branco text-xs uppercase tracking-wide">Alinhamento de Vendas (Smarketing)</strong>
                    <p className="text-xs text-cinza-texto/75">Sincronização entre campanhas de atração de demanda e processos internos de SDRs/comercial.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-vinho/30 pt-6 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <span className="text-[10px] font-mono text-cinza-texto/40 uppercase block">Modelo Operacional</span>
                <span className="text-xs text-branco font-semibold uppercase tracking-wider block mt-0.5">Sprints Mensais • OKRs Claras</span>
              </div>
              <button
                onClick={handleCtaClick}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-transparent border border-coral text-branco font-semibold text-xs px-6 py-3.5 rounded-full hover:bg-coral hover:text-branco transition-all cursor-pointer"
              >
                Agendar Diagnóstico Sênior
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
