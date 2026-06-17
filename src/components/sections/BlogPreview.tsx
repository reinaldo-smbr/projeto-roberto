/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { BLOG_ARTICLES } from '../../data';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { Route } from '../../types';

interface BlogPreviewProps {
  onNavigate: (route: Route, param?: string) => void;
}

export default function BlogPreview({ onNavigate }: BlogPreviewProps) {
  
  const handleArticleClick = (slug: string) => {
    onNavigate('blog', slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAllArticles = () => {
    onNavigate('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-preto py-24 md:py-32 border-t border-vinho/20 relative">
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-vinho/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div className="max-w-xl flex flex-col gap-4">
            <span className="text-xs font-mono text-coral uppercase tracking-widest bg-vinho/30 border border-vinho/55 px-3 py-1 rounded-full w-fit">
              CONHECIMENTO SEM FILTRO
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-branco tracking-tight leading-tight">
              Aprenda marketing estratégico com <br />
              <span className="font-bold text-coral">quem atua nos bastidores diários</span>
            </h2>
            <p className="font-sans text-sm text-cinza-texto leading-relaxed">
              Deciframos estudos de caso práticos, novas regras de tráfego de público e auditoria de margens. Sem enrolações acadêmicas e sem promessas de gurus de palanque.
            </p>
          </div>
          
          <button
            onClick={handleAllArticles}
            className="group inline-flex items-center gap-2 font-mono text-xs text-branco hover:text-coral transition-colors uppercase tracking-widest border-b border-coral pb-1 shrink-0 cursor-pointer"
          >
            Acessar todos os artigos
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Editorial Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_ARTICLES.slice(0, 3).map((article, index) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group bg-gradient-to-b from-[#150406]/30 to-preto border border-vinho/30 hover:border-coral/30 rounded-3xl p-6 flex flex-col justify-between hover:scale-[1.01] transition-all relative overflow-hidden shadow-lg cursor-pointer"
              onClick={() => handleArticleClick(article.slug)}
            >
              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between text-[11px] font-mono text-cinza-texto/50 mb-6 pb-4 border-b border-vinho/20">
                  <span className="text-coral uppercase tracking-widest font-semibold">{article.category}</span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-coral/70" />
                      {article.date}
                    </span>
                  </div>
                </div>

                {/* Article Info */}
                <h3 className="font-display font-bold text-branco text-base md:text-lg tracking-wide group-hover:text-coral transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs md:text-sm text-cinza-texto/80 mt-4 line-clamp-3 leading-relaxed">
                  {article.description}
                </p>
              </div>

              {/* Action Link Footer */}
              <div className="mt-8 pt-4 border-t border-vinho/20 flex items-center justify-between">
                <span className="text-[10px] font-mono text-cinza-texto/50 uppercase tracking-widest flex items-center gap-1">
                  <Clock className="w-3 h-3 text-coral/70" />
                  {article.readTime}
                </span>
                <span className="text-xs font-mono text-coral flex items-center gap-1 font-bold group-hover:translate-x-1 transition-transform">
                  Ler Artigo Completo
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
