/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { X, Check, HelpCircle, AlertTriangle, Lightbulb, TrendingUp } from 'lucide-react';

export default function ProblemSolution() {
  const marketingHype = [
    {
      title: "Métricas de Vaidade",
      desc: "Prometem 'alcance', 'impressões' e 'seguidores'. Mas curtidas não pagam folha de pagamento corporativa e visualização vazia não gera caixa real.",
    },
    {
      title: "Contratos de Gaveta de 12 Meses",
      desc: "Te prendem por um ano sem entregar um relatório claro sobre quanto das vendas veio diretamente do esforço de marketing deles.",
    },
    {
      title: "Sopa de Letrinhas e Jargões Extremos",
      desc: "Falam termos complexos em inglês para esconder a incapacidade técnica de analisar margens de contribuição e retorno sobre investimento.",
    },
    {
      title: "Estratégia do 'Prato Feito'",
      desc: "Aplicam o mesmo template genérico de postagens diárias seja você um e-commerce de cosméticos ou um consultório odontológico de alto padrão.",
    }
  ];

  const robertoEstrategia = [
    {
      title: "Pipeline e Caixa Real",
      desc: "Medimos taxas de conversão de leads, receita e impacto no lucro operacional líquido. Lemos e otimizamos o seu funil completo de vendas.",
    },
    {
      title: "Liberdade Baseada em Performance",
      desc: "Sem multas leoninas de fidelidade. O contrato se sustenta na entrega técnica, na clareza dos dados semanais e no respeito com seu capital.",
    },
    {
      title: "Dicionário de Negócios Simples",
      desc: "Traduzimos CAC, LTV e ROAS em português humano e analógico. Se você não entendeu o relatório, a falha é nossa, não sua.",
    },
    {
      title: "Estratégias Customizadas Concretas",
      desc: "Analisamos sua realidade de caixa, ticket médio e capacidade de atendimento para desenhar canais que atraem o público com orçamento aprovado.",
    }
  ];

  return (
    <section className="bg-preto py-24 md:py-32 border-t border-vinho/20 relative">
      {/* Decorative vertical subtle borders inside layout for architectural feel */}
      <div className="absolute top-0 bottom-0 left-[20%] w-[1px] bg-vinho/5 pointer-events-none hidden lg:block" />
      <div className="absolute top-0 bottom-0 left-[80%] w-[1px] bg-vinho/5 pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24 flex flex-col items-center gap-4">
          <span className="text-xs font-mono text-coral uppercase tracking-widest bg-vinho/30 border border-vinho/55 px-3 py-1 rounded-full">
            REALIDADE VS PROMESSA
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-branco tracking-tight leading-tight">
            Cansei do marketing digital de fachada. <br />
            <span className="text-coral">Vamos falar sobre lucro de verdade.</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-cinza-texto leading-relaxed">
            O mercado tradicional quer vender curtida para quem precisa pagar boletos. Abaixo está a diferença clara entre o marketing amador focado em visualizações e a engenharia comercial de conversão.
          </p>
        </div>

        {/* Dynamic Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          
          {/* Card left: Marketing comum (The Problem) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-[#1C0609] to-[#0A0A0A] border border-vinho/30 rounded-3xl p-6 md:p-8 hover:border-vinho/50 transition-colors"
          >
            <div className="flex items-center gap-3 border-b border-vinho/35 pb-5 mb-6">
              <div className="w-10 h-10 rounded-full bg-vinho/30 border border-vinho/60 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-coral/80" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-[#E2E2E2] text-lg uppercase tracking-wide">
                  O Marketing Digital Hype
                </h3>
                <p className="text-xs text-cinza-texto/50 font-mono">Como gastar R$ 50k e receber relatórios bonitos de curtidas</p>
              </div>
            </div>

            <div className="flex flex-col gap-6 md:gap-8">
              {marketingHype.map((p, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1 shrink-0">
                    <div className="w-5 h-5 rounded-full bg-coral/10 border border-coral/30 flex items-center justify-center">
                      <X className="w-3.5 h-3.5 text-coral" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-branco text-sm uppercase tracking-wide">
                      {p.title}
                    </h4>
                    <p className="text-xs md:text-sm text-cinza-texto/75 leading-relaxed mt-1">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card right: Solução Roberto / Mais Resultado */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-[#2B0A0E]/60 to-[#0A0A0A] border-2 border-coral/40 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden"
          >
            {/* Visual badge highlight */}
            <div className="absolute top-0 right-0 bg-coral text-branco text-[10px] font-mono tracking-widest px-4 py-1 rounded-bl-xl uppercase font-semibold">
              Recomendado
            </div>

            <div className="flex items-center gap-3 border-b border-coral/30 pb-5 mb-6">
              <div className="w-10 h-10 rounded-full bg-coral/10 border border-coral/45 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-coral" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-[#FFFFFF] text-lg uppercase tracking-wide">
                  Mais Resultado Estratégico
                </h3>
                <p className="text-xs text-coral font-mono">Como alavancar canais reais e blindar o caixa da empresa</p>
              </div>
            </div>

            <div className="flex flex-col gap-6 md:gap-8">
              {robertoEstrategia.map((s, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1 shrink-0">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-branco text-sm uppercase tracking-wide">
                      {s.title}
                    </h4>
                    <p className="text-xs md:text-sm text-cinza-texto leading-relaxed mt-1">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Sarcastic analog quote inside box with beautiful layout */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 md:mt-24 p-6 md:p-8 rounded-2xl bg-gradient-to-r from-vinho/20 to-transparent border border-vinho/30 flex flex-col md:flex-row gap-6 items-center"
        >
          <div className="w-14 h-14 rounded-full bg-vinho/45 border border-coral flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6 text-coral" />
          </div>
          <div>
            <h4 className="font-display font-bold text-branco tracking-tight text-base mb-1">
              Analogia do Professor: "O Balde Furado"
            </h4>
            <p className="font-sans text-xs md:text-sm text-cinza-texto leading-relaxed">
              "Tráfego pago sem funil estruturado é como tentar encher um balde que tem 5 furos no fundo usando uma mangueira de alta pressão. Você gasta uma conta de água absurda e o balde continua vazio. Vamos primeiro fechar as rachaduras do seu processo de vendas e fidelização para depois injetar tráfego." — <strong className="text-coral font-semibold">Roberto Moreira</strong>
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
