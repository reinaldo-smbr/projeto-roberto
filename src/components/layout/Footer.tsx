/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Mail, MapPin, Phone, Shield, ArrowUpRight } from 'lucide-react';
import { Route } from '../../types';

interface FooterProps {
  onNavigate: (route: Route) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNav = (route: Route) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050203] border-t border-vinho/30 pt-16 pb-12 text-cinza-texto font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-vinho/20">
          
          {/* Column 1: Brand & Bio */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-vinho border border-coral flex items-center justify-center font-display font-extrabold text-coral text-sm">
                MR
              </div>
              <span className="font-display font-bold text-branco tracking-wider text-base uppercase">
                Roberto Moreira
              </span>
            </div>
            <p className="text-sm leading-relaxed text-cinza-texto/80 mt-2">
              Marketing de verdade, focado em retorno financeiro, processos transparentes e dados tangíveis. Chega de relatórios cheios de vaidades e curtidas.
            </p>
            <div className="flex items-center gap-2 mt-4 text-xs font-mono text-coral uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-coral animate-ping"></span>
              Foco RJ • SP • MG • RS • PR
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-semibold text-branco text-sm uppercase tracking-wider">
              Navegação
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <button 
                  onClick={() => handleNav('home')} 
                  className="hover:text-coral transition-colors cursor-pointer text-left flex items-center gap-1 group"
                >
                  Início
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('quem-eu-sou')} 
                  className="hover:text-coral transition-colors cursor-pointer text-left flex items-center gap-1 group"
                >
                  Quem Sou
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('cases')} 
                  className="hover:text-coral transition-colors cursor-pointer text-left flex items-center gap-1 group"
                >
                  Cases de Sucesso
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('calculadora-roi')} 
                  className="hover:text-coral transition-colors cursor-pointer text-left flex items-center gap-1 group"
                >
                  Calculadora de ROI
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources & Corporate */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-semibold text-branco text-sm uppercase tracking-wider">
              Conhecimento
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <button 
                  onClick={() => handleNav('blog')} 
                  className="hover:text-coral transition-colors cursor-pointer text-left flex items-center gap-1 group"
                >
                  Blog & Artigos
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('politica-de-privacidade')} 
                  className="hover:text-coral transition-colors cursor-pointer text-left flex items-center gap-1 group"
                >
                  Privacidade
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('termos')} 
                  className="hover:text-coral transition-colors cursor-pointer text-left flex items-center gap-1 group"
                >
                  Termos de Uso
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-semibold text-branco text-sm uppercase tracking-wider">
              Escritório & Contato
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-coral mt-0.5 shrink-0" />
                <span className="leading-snug text-cinza-texto/80">
                  Rua Felipe Camarão, 151<br />
                  Tijuca, Rio de Janeiro — RJ
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-coral shrink-0" />
                <a href="mailto:roberto@maisresultado.net" className="hover:text-coral transition-colors">
                  roberto@maisresultado.net
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-coral shrink-0" />
                <a href="tel:21970138383" className="hover:text-coral transition-colors">
                  (21) 97013-8383
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-cinza-texto/50">
          <div>
            &copy; {currentYear} Roberto Moreira | Mais Resultado. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-1 text-[11px] leading-none">
            <Shield className="w-3.5 h-3.5 text-coral" />
            Marketing de Alta Performance Sem Misticismo
          </div>
        </div>

      </div>
    </footer>
  );
}
