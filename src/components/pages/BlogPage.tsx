/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Route } from '../../types';
import { BLOG_ARTICLES } from '../../data';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  BookOpen, 
  Sparkles, 
  Share2, 
  Check, 
  ArrowUpRight, 
  TrendingUp, 
  ShieldCheck,
  MessageSquare,
  Facebook,
  Linkedin,
  Twitter
} from 'lucide-react';

interface BlogPageProps {
  onNavigate: (route: Route, param?: string) => void;
  selectedArticleSlug: string | null;
  setSelectedArticleSlug: (slug: string | null) => void;
}

export default function BlogPage({ onNavigate, selectedArticleSlug, setSelectedArticleSlug }: BlogPageProps) {
  const [filterCategory, setFilterCategory] = useState<string>('todos');
  const [copiedLink, setCopiedLink] = useState(false);

  // Categories extraction
  const categories = ['todos', ...Array.from(new Set(BLOG_ARTICLES.map(a => a.category)))];

  const filteredArticles = filterCategory === 'todos'
    ? BLOG_ARTICLES
    : BLOG_ARTICLES.filter(a => a.category === filterCategory);

  const activeArticle = selectedArticleSlug 
    ? BLOG_ARTICLES.find(a => a.slug === selectedArticleSlug) 
    : null;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCtaClick = () => {
    onNavigate('contato');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-preto text-cinza-texto min-h-screen pt-28 pb-20 relative overflow-hidden">
      
      {/* Decorative vectors */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-vinho/15 via-transparent to-transparent pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-10 w-[300px] h-[300px] rounded-full bg-coral/5 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        <AnimatePresence mode="wait">
          {!activeArticle ? (
            
            // --- LIST VIEW ---
            <motion.div
              key="list-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              
              {/* EDITORIAL HEADER */}
              <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center gap-4">
                <span className="text-xs font-mono text-coral uppercase tracking-widest bg-vinho/30 border border-vinho/55 px-3 py-1 rounded-full">
                  CONHECIMENTO SEM FILTRO
                </span>
                <h1 className="font-display font-medium text-4xl sm:text-5xl text-branco tracking-tight uppercase">
                  O Marketing Sem <br className="hidden sm:inline" />
                  <span className="font-extrabold text-coral italic border-b-2 border-coral">
                    Misticismo e Buzzwords
                  </span>
                </h1>
                <p className="font-sans text-sm md:text-base text-cinza-texto leading-relaxed">
                  Deciframos os bastidores operacionais reais, análises de cohort, CAC, LTV e as fraudes de tráfego que as agências tradicionais tentam varrer para debaixo do tapete.
                </p>
              </div>

              {/* CATEGORIES FILTERS */}
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-5 py-2' rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer py-2 ${
                      filterCategory === cat
                        ? 'bg-coral text-branco border border-coral shadow-lg'
                        : 'bg-vinho/20 text-cinza-texto/80 border border-vinho/40 hover:border-coral/50'
                    }`}
                  >
                    {cat === 'todos' ? 'Todos os Assuntos' : cat}
                  </button>
                ))}
              </div>

              {/* ARTICLES GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                {filteredArticles.map((article, idx) => (
                  <article
                    key={article.slug}
                    onClick={() => {
                      setSelectedArticleSlug(article.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group bg-gradient-to-b from-[#150406] to-preto border border-vinho/30 hover:border-coral/30 rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:scale-[1.01] transition-all relative overflow-hidden shadow-xl cursor-pointer"
                  >
                    <div>
                      {/* Meta information */}
                      <div className="flex items-center justify-between text-[11px] font-mono text-cinza-texto/50 mb-6 pb-4 border-b border-vinho/20">
                        <span className="text-coral uppercase tracking-widest font-semibold">{article.category}</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-coral/70" />
                          {article.date}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-branco text-base sm:text-lg tracking-wide group-hover:text-coral transition-colors line-clamp-2 leading-snug">
                        {article.title}
                      </h3>

                      <p className="text-xs md:text-sm text-cinza-texto/80 mt-4 line-clamp-3 leading-relaxed">
                        {article.description}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-vinho/20 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-cinza-texto/50 uppercase tracking-widest flex items-center gap-1">
                        <Clock className="w-3 h-3 text-coral/70" />
                        {article.readTime}
                      </span>
                      <span className="text-xs font-mono text-coral flex items-center gap-1 font-bold">
                        Ler Artigo
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </div>
                  </article>
                ))}
              </div>

            </motion.div>
          ) : (
            
            // --- DETAILED VIEW (SINGLE ARTICLE) ---
            <motion.article
              key="article-detail"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto"
            >
              {/* Back button */}
              <button
                onClick={() => setSelectedArticleSlug(null)}
                className="inline-flex items-center gap-2 text-xs font-mono text-coral hover:text-branco uppercase tracking-widest border border-vinho/40 bg-vinho/20 px-4 py-2 rounded-full cursor-pointer transition-colors mb-12"
              >
                <ArrowLeft className="w-4 h-4" /> Voltar para o Blog
              </button>

              {/* Article metadata Header */}
              <div className="flex items-center gap-3 text-xs font-mono text-coral/80 uppercase tracking-widest mb-4">
                <span>{activeArticle.category}</span>
                <span>•</span>
                <span>{activeArticle.date}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
              </div>

              {/* Title & description */}
              <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-branco leading-tight uppercase tracking-tight mb-6">
                {activeArticle.title}
              </h1>

              <p className="font-sans text-emerald-400 text-sm sm:text-base leading-relaxed mb-8 border-l-2 border-coral pl-4 italic">
                {activeArticle.description}
              </p>

              {/* Author Slot */}
              <div className="flex items-center gap-3 border-y border-vinho/30 py-4 mb-8">
                <div className="w-10 h-10 rounded-full bg-vinho border border-coral flex items-center justify-center font-display font-bold text-coral text-xs">
                  RM
                </div>
                <div>
                  <span className="text-xs font-mono text-branco block uppercase tracking-wide">{activeArticle.author}</span>
                  <span className="text-[10px] text-cinza-texto/50 font-mono uppercase">Autor Primário & Strategist</span>
                </div>
                
                {/* Micro Action Button Bar */}
                <div className="ml-auto flex items-center gap-2">
                  <button 
                    onClick={handleShare}
                    className="p-2 border border-vinho/40 bg-vinho/10 rounded-full text-cinza-texto hover:text-branco hover:border-coral cursor-pointer transition-colors relative"
                    title="Copiar Link"
                  >
                    {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                    {copiedLink && (
                      <span className="absolute -top-8 right-0 bg-coral text-branco text-[8px] font-mono px-2 py-0.5 rounded uppercase">
                        Copiado!
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Deep Editorial body contents - Highly stylized */}
              <div className="prose prose-invert max-w-none text-xs sm:text-sm md:text-base text-cinza-texto/90 space-y-6 leading-relaxed font-sans mb-16">
                <p>
                  No marketing digital de performance, focado em alta conversão de vendas, a grande maioria dos analistas e agências de publicidade tradicionais se apoia em relatórios automáticos gerados pelo Facebook Ads ou Google Ads.
                </p>
                
                <h3 className="font-display font-bold text-branco text-sm sm:text-base tracking-wide uppercase pt-4">
                  O Perigo do ROAS Estático
                </h3>
                <p>
                  O que muitos esquecem é que esses painéis tratam a relação de vendas sob o conceito estático do clique. Se o pixel registrou uma transação, ele assume um retorno saudável. Mas o tráfego pago não tem ciência de devoluções de mercadorias, taxas de estorno e impostos operacionais.
                </p>
                <p>
                  {activeArticle.content}
                </p>

                <div className="p-6 rounded-2xl bg-gradient-to-r from-vinho/30 to-transparent border border-vinho/40 text-xs sm:text-sm my-8 leading-relaxed">
                  <strong className="text-branco uppercase tracking-wider font-display block mb-1">A Solução Pragmática:</strong>
                  Sempre cruze o custo total de mídias de veiculação ativa diretamente com a entrada real faturada no software CRM integrado ao extrato operacional bancário da empresa ao final de cada sprint de 15 dias.
                </div>

                <h3 className="font-display font-bold text-branco text-sm sm:text-base tracking-wide uppercase pt-4">
                  Metrificação Sob a Dinâmica de Cohort
                </h3>
                <p>
                  A única forma segura de proteger o caixa do empresário de se tornar dependente crônico de mídia paga é focar em ações robustas de Lifetime Value (LTV). Estimular novos pedidos para a mesma base inativa usando e-mail nativo integrado e canais estratégicos de WhatsApp.
                </p>
              </div>

              {/* POST FOOTER SIGN-UP TRIGGER REPRESENTING RETRO/MODERN CALL TO ACTION */}
              <div className="bg-[#0B0203] border border-vinho/55 rounded-3xl p-8 text-center flex flex-col items-center gap-4">
                <ShieldCheck className="w-10 h-10 text-coral" />
                <h4 className="font-display font-bold text-branco text-lg uppercase tracking-wide">
                  Quer parar de queimar verba de anúncios?
                </h4>
                <p className="text-xs text-cinza-texto/80 max-w-md leading-relaxed">
                  Agende um diagnóstico exclusivo com o Roberto Moreira para auditar as taxas completas de conversão do seu e-commerce ou clínica premium.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full max-w-xs">
                  <button 
                    onClick={handleCtaClick}
                    className="flex-1 bg-coral text-branco font-semibold text-xs px-6 py-3.5 rounded-full hover:bg-coral/90 cursor-pointer transition-all uppercase tracking-widest"
                  >
                    Contato Direto
                  </button>
                  <a
                    href="https://calendly.com/robertomoreira/30min"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="flex-1 border border-vinho text-cinza-texto hover:text-branco font-semibold text-xs px-6 py-3.5 rounded-full hover:bg-vinho/20 transition-all text-center uppercase tracking-widest line-clamp-1 flex items-center justify-center gap-1.5"
                  >
                    Agendar 30m
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </motion.article>
          )}
        </AnimatePresence>

      </div>

    </div>
  );
}
