/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      className="fixed bottom-6 right-6 z-50 pointer-events-auto"
    >
      <a
        href="https://wa.me/5521970138383?text=Ol%C3%A1%20Roberto,%20gostaria%20de%20conversar%20sobre%20o%20marketing%20da%20minha%20empresa."
        target="_blank"
        referrerPolicy="no-referrer"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 sm:p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 group relative"
        aria-label="Fale Direto no WhatsApp"
      >
        {/* Animated radar rings indicating live priority status */}
        <span className="absolute -inset-1 border-2 border-dashed border-[#25D366]/40 rounded-full animate-spin-slow group-hover:border-[#25D366] transition-all" />
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 group-hover:opacity-0 transition-opacity" />

        <MessageSquare className="w-6 h-6 shrink-0 relative z-10 fill-white text-white" />
        
        {/* Side slide text on desktop hover */}
        <span className="max-w-0 overflow-hidden text-sm font-semibold tracking-wide whitespace-nowrap group-hover:max-w-[150px] transition-all duration-300 ease-in-out relative z-10 text-white font-sans">
          Falar com Roberto
        </span>
      </a>
    </motion.div>
  );
}
