/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Route } from '../../types';
import { 
  ArrowRight, 
  Sparkles, 
  Award, 
  Compass, 
  SearchCheck, 
  CheckCircle, 
  TrendingUp, 
  BookOpen, 
  Cpu, 
  Flame, 
  ArrowUpRight 
} from 'lucide-react';

interface QuemEuSouPageProps {
  onNavigate: (route: Route) => void;
}

export default function QuemEuSouPage({ onNavigate }: QuemEuSouPageProps) {
  
  const manifestoPoints = [
    {
      number: "01",
      title: "Antídoto contra métricas vazias",
      desc: "Anúncio que gera apenas curtida e tapinha nas costas do empresário não paga folha tributária. Medimos sucesso por pipeline gerado e lucro no caixa operacional."
    },
    {
      number: "02",
      title: "Transparência dolorosa",
      desc: "Se a sua taxa de fechamento comercial estiver ruim, eu vou apontar o erro. O marketing atrai o cliente, mas o comercial precisa fechar com governança. Alinhamos ambos."
    },
    {
      number: "03",
      title: "Sem amarras artificiais",
      desc: "Contratos de fidelidade intermináveis servem para proteger agências de baixo rendimento. Nós trabalhamos em sprints mensais focados em OKRs tangíveis."
    }
  ];

  const toolsAndFrameworks = [
    "Meta Ads Premium",
    "Google Search & Maps Performance",
    "Funis de e-mail e CRM HubSpot",
    "Google Tag Manager & GA4 Avançado",
    "Automações Customizadas de WhatsApp",
    "Processos Comerciais SDR/LDR",
    "Análise de Cohort e LTV",
    "SQL & Dashboards Automatizados"
  ];

  const handleCtaClick = () => {
    onNavigate('contato');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-preto text-cinza-texto min-h-screen pt-28 pb-16 relative overflow-hidden">
      
      {/* Editorial Ambient Backgrounds */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-vinho/20 via-transparent to-transparent pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] rounded-full bg-coral/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* SECTION 1: Editorial Hero & Short Bio */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-12 md:py-20 border-b border-vinho/20">
          
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-vinho/40 border border-vinho text-xs font-mono text-coral uppercase tracking-widest w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              Roberto Moreira • A Mente por trás dos Resultados
            </div>

            <h1 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-branco tracking-tight leading-[1.1] uppercase">
              Abomino o amadorismo.<br className="hidden sm:inline" />
              <span className="font-extrabold text-coral italic">
                Cultivo faturamento real.
              </span>
            </h1>

            <p className="font-sans text-base md:text-lg text-cinza-texto leading-relaxed max-w-2xl">
              Sou o Roberto Moreira. Atuo como consultor sênior de marketing digital e growth hacking. Minha carreira é pautada por uma única obsessão: <strong>substituir palpites por estatística aplicada às vendas de alta performance.</strong>
            </p>

            <p className="font-sans text-sm md:text-base text-cinza-texto/80 leading-relaxed max-w-2xl">
              Enquanto o mercado de agências tradicionais se especializou em vender 'pacotes de postagens semanais' que servem apenas para alimentar algoritmos egoístas, eu me especializei em analisar a estrutura real de custos de pequenas e médias empresas. Seus canais de aquisição precisam sustentar a operação.
            </p>

            {/* Quick Micro Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-vinho/30 mt-4">
              <div>
                <span className="text-3xl font-display font-black text-branco">12+ Anos</span>
                <p className="text-[10px] font-mono uppercase text-cinza-texto/50 mt-1 tracking-widest">No Campo de Batalha</p>
              </div>
              <div>
                <span className="text-3xl font-display font-black text-branco">RJ/SP/MG</span>
                <p className="text-[10px] font-mono uppercase text-cinza-texto/50 mt-1 tracking-widest">Principais Hubs Atendidos</p>
              </div>
              <div>
                <span className="text-3xl font-display font-black text-branco">R$ 5M+</span>
                <p className="text-[10px] font-mono uppercase text-cinza-texto/50 mt-1 tracking-widest">Investimento Otimizado</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center mt-6 lg:mt-0">
            <div className="relative w-full max-w-[350px] aspect-[4/5] bg-gradient-to-tr from-[#1C0609] via-bordo to-preto rounded-3xl p-6 border-2 border-coral/30 flex flex-col justify-between overflow-hidden shadow-2xl">
              <div className="absolute top-4 left-4 text-xs font-mono text-coral/80">HISTORIC PHOTO SLOT</div>
              
              {/* Premium Vector Executive Portrait Design */}
              <div className="w-40 h-40 rounded-full bg-gradient-to-b from-vinho via-bordo to-preto border-2 border-coral p-1.5 flex items-center justify-center mx-auto my-auto relative">
                <span className="font-display font-black text-branco text-5xl tracking-widest">RM</span>
                {/* Modern visual reticle radar effect */}
                <div className="absolute -inset-2 border border-dashed border-coral/30 rounded-full animate-spin-slow" />
              </div>

              <div className="mt-auto border-t border-vinho/30 pt-4 text-center">
                <span className="text-xs font-mono text-branco block uppercase tracking-wider">ROBERTO MOREIRA</span>
                <span className="text-[10px] text-coral font-mono uppercase tracking-widest block mt-1">Sênior Marketing Advisor & Partner</span>
              </div>
            </div>
          </div>

        </section>


        {/* SECTION 2: The Manifesto / Creeds (Our philosophy representing ICP-B & A) */}
        <section className="py-20 md:py-28 border-b border-vinho/20">
          <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center gap-3">
            <span className="text-xs font-mono text-coral uppercase tracking-widest bg-vinho/20 border border-vinho/50 px-3 py-1 rounded-full">
              O MANIFESTO
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-branco tracking-tight">
              Regras inegociáveis que <span className="text-coral">blindam o seu capital</span>
            </h2>
            <p className="font-sans text-sm md:text-base text-cinza-texto">
              Eu não sou apenas mais um prestadora de serviço contratado. Meus termos de governança são desenhados para proteger cada centavo investido na minha metodologia.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {manifestoPoints.map((point, idx) => (
              <div 
                key={idx} 
                className="bg-gradient-to-hb from-[#150406] to-[#0A0A0A] border border-vinho/40 rounded-2xl p-6 md:p-8 flex flex-col justify-between group hover:border-coral/20 hover:scale-[1.01] transition-all duration-300"
              >
                <div>
                  <span className="font-display font-black text-coral/30 text-4xl block mb-6">{point.number}</span>
                  <h3 className="font-display font-bold text-branco text-base tracking-wide uppercase mb-3">
                    {point.title}
                  </h3>
                  <p className="text-xs md:text-sm text-cinza-texto/85 leading-relaxed">
                    {point.desc}
                  </p>
                </div>

                <div className="border-t border-vinho/20 pt-4 mt-6 text-left">
                  <span className="text-[10px] font-mono text-coral/80 uppercase tracking-widest">Auditoria Inteligente</span>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* SECTION 3: The Daily Life Analogy (Professor Angle) */}
        <section className="py-20 md:py-28 border-b border-vinho/20 bg-[#0B0304]/35 relative rounded-3xl px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-20 h-20 rounded-full bg-coral/10 border-2 border-coral flex items-center justify-center">
                <Flame className="w-10 h-10 text-coral animate-pulse" />
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-5">
              <span className="text-xs font-mono text-coral uppercase tracking-widest">ANALOGIA DO COTIDIANO • PROFESSOR ANALÓGICO</span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-branco leading-tight uppercase">
                "Você compraria uma Ferrari sem motor?"
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-base text-cinza-texto leading-relaxed">
                "Muitos proprietários chegam até mim orgulhosos das suas novas 'ferramentas digitais de IA automáticas' ou de designs caros aplicados por agências boutique. Mas quando pergunto: <strong>'Qual o seu Custo de Aquisição por cliente assinado?'</strong>, há um silêncio constrangedor."
              </p>
              <p className="font-sans text-xs sm:text-sm text-cinza-texto/80 leading-relaxed">
                Contratar tráfego pago sem alinhar CRM, automação e script com seu time de SDRs reais é o equivalente a comprar uma Ferrari incrível sem o motor primário. É bonito de assistir no estacionamento, mas jamais levará sua empresa para o destino final. Estruturamos toda a engrenagem juntos.
              </p>
            </div>

          </div>
        </section>


        {/* SECTION 4: Tools & Qualifications */}
        <section className="py-20 md:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-vinho/45 border border-vinho text-xs font-mono text-coral uppercase tracking-widest w-fit">
              <Cpu className="w-3.5 h-3.5" />
              Infraestrutura & Domínios de Growth
            </div>

            <h3 className="font-display font-bold text-2xl sm:text-3xl text-branco tracking-tight uppercase">
              Não inventamos moda, <br />
              <span className="text-coral">implementamos escala robusta</span>
            </h3>

            <p className="font-sans text-xs sm:text-sm md:text-base text-cinza-texto leading-relaxed">
              Trabalhamos monitorando as maiores plataformas do mercado mundial. Isso nos garante precisão na coleta de dados estatísticos de pixel para mapeamento, além de e-mail marketing nativo integrado sem chances de pontuações de spam.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {toolsAndFrameworks.map((tool, index) => (
              <div 
                key={index} 
                className="bg-[#0A0A0A] border border-vinho/30 p-4 rounded-xl flex items-center gap-3 hover:border-coral/30 hover:bg-vinho/10 transition-colors"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-coral shrink-0" />
                <span className="text-xs sm:text-sm font-sans font-medium text-branco">
                  {tool}
                </span>
              </div>
            ))}
          </div>

        </section>


        {/* SECTION 5: Trust Banner & Action */}
        <section className="py-16 bg-gradient-to-r from-vinho/40 to-transparent border border-vinho/50 rounded-3xl p-8 md:p-12 text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-8 mt-12">
          <div className="flex flex-col gap-3 max-w-xl">
            <span className="text-xs font-mono text-coral uppercase tracking-widest">PROXIMO PASSO SEGURO</span>
            <h4 className="font-display font-bold text-branco text-xl sm:text-2xl leading-tight">
              Deseja um diagnóstico estratégico das suas taxas comerciais?
            </h4>
            <p className="text-xs sm:text-sm text-cinza-texto/80 leading-relaxed">
              Sentamos com você, em Belo Horizonte, Rio de Janeiro, São Paulo, Paraná ou Rio Grande do Sul de forma online para desenhar o seu mapa de crescimento exclusivo.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
            <button
              onClick={handleCtaClick}
              className="flex items-center justify-center gap-2 bg-coral text-branco font-semibold text-xs uppercase tracking-widest px-8 py-4.5 rounded-full hover:bg-coral/90 transition-all cursor-pointer"
            >
              Iniciar Conversa Reais
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="https://calendly.com/robertomoreira/30min"
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-vinho text-cinza-texto hover:text-branco font-semibold text-xs uppercase tracking-widest px-8 py-4.5 rounded-full hover:bg-vinho/20 transition-all"
            >
              Minutos no Calendly
            </a>
          </div>
        </section>

      </div>

    </div>
  );
}
