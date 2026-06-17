/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, ArrowUpRight, MessageSquare, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Route } from '../../types';

interface NavbarProps {
  currentRoute: Route;
  onNavigate: (route: Route) => void;
}

export default function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Início', route: 'home' as Route },
    { label: 'Quem Sou', route: 'quem-eu-sou' as Route },
    { label: 'Cases de Sucesso', route: 'cases' as Route },
    { label: 'Calculadora de ROI', route: 'calculadora-roi' as Route },
    { label: 'Blog', route: 'blog' as Route },
    { label: 'Contato', route: 'contato' as Route },
  ];

  const handleNavClick = (route: Route) => {
    onNavigate(route);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-preto/80 backdrop-blur-md border-b border-vinho/30">
      <div className="max-w-7xl mx-auto px-6 h-20 md:h-24 flex items-center justify-between">
        
        {/* Logo Section */}
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 group text-left cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-vinho border border-coral flex items-center justify-center font-display font-extrabold text-coral text-lg shadow-sm group-hover:bg-coral group-hover:text-branco transition-all duration-300">
            MR
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-branco text-base tracking-wider uppercase group-hover:text-coral transition-colors duration-300">
              Roberto Moreira
            </span>
            <span className="text-xs text-cinza-texto font-mono tracking-widest uppercase">
              Mais Resultado
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.route}
              onClick={() => handleNavClick(item.route)}
              className={`font-sans text-sm tracking-wide transition-colors relative py-2 cursor-pointer ${
                currentRoute === item.route 
                  ? 'text-coral font-semibold' 
                  : 'text-cinza-texto hover:text-branco'
              }`}
            >
              {item.label}
              {currentRoute === item.route && (
                <motion.div 
                  layoutId="activeNavLine" 
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-coral" 
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="https://wa.me/5521970138383?text=Ol%C3%A1%20Roberto%20gostaria%20de%20agendar%20uma%20conversa."
            target="_blank"
            referrerPolicy="no-referrer"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-mono text-xs px-4 py-2 text-cinza-texto hover:text-branco transition-colors rounded-full border border-vinho hover:border-coral"
          >
            <MessageSquare className="w-3.5 h-3.5 text-coral" />
            (21) 97013-8383
          </a>
          
          <a
            href="https://calendly.com/robertomoreira/30min"
            target="_blank"
            referrerPolicy="no-referrer"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-sans font-semibold text-xs px-5 py-2.5 rounded-full bg-coral text-branco hover:bg-coral/90 transition-all shadow-sm hover:shadow-md active:scale-95"
          >
            Agendar Reunião
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-cinza-texto hover:text-branco transition-colors cursor-pointer"
          aria-label="Alternar Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 md:top-24 left-0 w-full bg-preto border-b border-vinho/40 lg:hidden flex flex-col px-6 py-8 gap-6 z-40 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  className={`text-left font-display font-semibold text-lg py-1 cursor-pointer transition-colors ${
                    currentRoute === item.route ? 'text-coral' : 'text-cinza-texto hover:text-branco'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <hr className="border-vinho/30" />

            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/5521970138383?text=Ol%C3%A1%20Roberto"
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-vinho text-cinza-texto font-mono py-3 rounded-full hover:bg-vinho/20 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <Phone className="w-4 h-4 text-coral" />
                Dúvidas: (21) 97013-8383
              </a>
              <a
                href="https://calendly.com/robertomoreira/30min"
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-coral text-branco font-semibold py-3.5 rounded-full hover:bg-coral/90 transition-all"
                onClick={() => setIsOpen(false)}
              >
                Agendar Reunião (30min)
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
