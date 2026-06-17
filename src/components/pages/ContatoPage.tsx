/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Route } from '../../types';
import { 
  Mail, 
  Phone, 
  Building, 
  TrendingUp, 
  HelpCircle, 
  ArrowUpRight, 
  CheckCircle, 
  Briefcase, 
  DollarSign, 
  Clock, 
  MapPin, 
  Send,
  Sparkles,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

interface ContatoPageProps {
  onNavigate: (route: Route) => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  segment: string;
  revenueRange: string;
  trafficBudget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  segment?: string;
  revenueRange?: string;
  trafficBudget?: string;
  message?: string;
}

export default function ContatoPage({ onNavigate }: ContatoPageProps) {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    company: '',
    segment: '',
    revenueRange: '',
    trafficBudget: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const segments = [
    "E-commerce / Lojas Virtuais",
    "Clínicas Médicas / Odontologia Premium",
    "Serviços Sênior / Consultorias",
    "SaaS / Empresas de Tecnologia",
    "Franquias / Varejo Local Estuturado",
    "Outros Setores"
  ];

  const revenues = [
    "Até R$ 30.000 / mês",
    "R$ 30.000 a R$ 100.000 / mês",
    "R$ 100.000 a R$ 300.000 / mês",
    "Acima de R$ 300.000 / mês"
  ];

  const budgets = [
    "Até R$ 3.000 / mês",
    "R$ 3.000 a R$ 10.000 / mês",
    "R$ 10.000 a R$ 30.000 / mês",
    "Acima de R$ 30.000 / mês"
  ];

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    // Name Validation
    if (!formData.name.trim()) {
      newErrors.name = "Nome completo é obrigatório";
    } else if (formData.name.trim().split(" ").length < 2) {
      newErrors.name = "Por favor, insira sobrenome também";
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "E-mail comercial é obrigatório";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "E-mail inválido";
    } else {
      // Suggest corporate email
      const freeProviders = ['gmail.com', 'outlook.com', 'hotmail.com', 'yahoo.com', 'aol.com'];
      const emailDomain = formData.email.split('@')[1]?.toLowerCase();
      if (freeProviders.includes(emailDomain)) {
        // Just a soft hint, not a hard barrier, but nice for business focus
      }
    }

    // Phone Validation
    if (!formData.phone.trim()) {
      newErrors.phone = "WhatsApp corporativo é obrigatório";
    } else if (formData.phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = "Número de telefone inválido (mínimo 10 dígitos)";
    }

    // Company Validation
    if (!formData.company.trim()) {
      newErrors.company = "Nome da empresa/marca é obrigatório";
    }

    // Select validations
    if (!formData.segment) {
      newErrors.segment = "Selecione o segmento principal de atuação";
    }
    if (!formData.revenueRange) {
      newErrors.revenueRange = "Informe a média de faturamento atual";
    }
    if (!formData.trafficBudget) {
      newErrors.trafficBudget = "Informe a verba pretendida de mídia";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Descreva os seus principais gargalos de aquisição";
    } else if (formData.message.trim().length < 15) {
      newErrors.message = "Seja mais detalhado (mínimo 15 caracteres) para qualificar seu diagnóstico";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error dynamically
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Basic WhatsApp Brazilian format mask (XX) XXXXX-XXXX
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    
    let formatted = value;
    if (value.length > 2) {
      formatted = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    }
    if (value.length > 7) {
      formatted = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    }
    
    setFormData(prev => ({ ...prev, phone: formatted }));
    if (errors.phone) {
      setErrors(prev => ({ ...prev, phone: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate clean server communication
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  // Generate WhatsApp pre-filled link
  const getWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Olá Roberto, realizei o pré-cadastro de diagnóstico estratégico.\n\n` +
      `*Nome:* ${formData.name}\n` +
      `*Empresa:* ${formData.company} (${formData.segment})\n` +
      `*Faturamento:* ${formData.revenueRange}\n` +
      `*Desafio:* ${formData.message}`
    );
    return `https://wa.me/5521970138383?text=${text}`;
  };

  return (
    <div className="bg-preto text-cinza-texto min-h-screen pt-28 pb-20 relative overflow-hidden">
      
      {/* Decorative grids & colors */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[550px] bg-gradient-to-b from-vinho/15 via-transparent to-transparent pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] rounded-full bg-coral/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            
            // --- CONTACT FORM STATE ---
            <motion.div
              key="contact-form-layout"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-8"
            >
              
              {/* Left Column: Brand Pillars, Guarantees & Real Contacts (5 cols) */}
              <div className="lg:col-span-5 space-y-8">
                
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-vinho/40 border border-vinho text-[10px] font-mono text-coral uppercase tracking-widest w-fit">
                    <Sparkles className="w-3.5 h-3.5" />
                    Filtro Seletivo Avançado
                  </div>
                  <h1 className="font-display font-medium text-4xl sm:text-5xl text-branco tracking-tight uppercase leading-tight">
                    Solicite seu <br />
                    <span className="font-extrabold text-coral italic">
                      Diagnóstico.
                    </span>
                  </h1>
                  <p className="font-sans text-xs sm:text-sm md:text-base text-cinza-texto leading-relaxed">
                    Não trabalhamos com planilhas genéricas. Roberto Moreira senta individualmente com no máximo <strong>4 novos parceiros por mês</strong> para reestruturar canais de anúncios, CAC e rotinas corporativas de conversão.
                  </p>
                </div>

                {/* Requirements / Pre-qualification rules */}
                <div className="bg-gradient-to-b from-vinho/10 to-[#0A0A0A] border border-vinho/30 rounded-2xl p-6 space-y-4">
                  <span className="text-[10px] font-mono text-coral uppercase tracking-widest block font-bold">
                    CRITÉRIOS MÍNIMOS DE ADMISSÃO
                  </span>
                  
                  <ul className="space-y-3">
                    <li className="flex gap-2 text-xs">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-branco block">Presença Comercial</strong>
                        Sua estrutura de vendas precisa contar com ao menos 1 atendente comercial ou SDR real qualificado.
                      </div>
                    </li>
                    <li className="flex gap-2 text-xs">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-branco block">Investimento Mínimo</strong>
                        Capacidade de alocar pelo menos R$ 2.500 mensais líquidos para as verbas diretas de veiculação (Facebook/Google).
                      </div>
                    </li>
                    <li className="flex gap-2 text-xs">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-branco block">Compromisso do Fundador</strong>
                        Disponibilidade de tempo do proprietário nos primeiros 15 dias de onboarding para validação do pipeline.
                      </div>
                    </li>
                  </ul>
                </div>

                {/* Legal & Local Info */}
                <div className="space-y-4 font-mono text-xs text-cinza-texto/60 border-t border-vinho/20 pt-6">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-coral" />
                    <span>Rio de Janeiro • São Paulo • Belo Horizonte</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-coral" />
                    <span className="text-branco select-all">robertomoreira.comg@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-coral" />
                    <span>Expediente: Seg a Sex • 09:00 - 18:00 (UTC-3)</span>
                  </div>
                </div>

              </div>

              {/* Right Column: Interactive Real Time Form (7 cols) */}
              <div className="lg:col-span-7">
                <form 
                  onSubmit={handleSubmit}
                  className="bg-[#050203]/95 border border-vinho/35 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl relative"
                >
                  
                  <div className="flex items-center gap-2 border-b border-vinho/25 pb-4">
                    <Briefcase className="w-4 h-4 text-coral" />
                    <span className="text-xs font-mono text-branco uppercase tracking-wider font-bold">Ficha de Diagnóstico Comercial</span>
                  </div>

                  {/* DOUBLE GRID - Nome & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Nome Completo */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-[11px] font-mono text-branco uppercase tracking-wide">
                        Nome Completo *
                      </label>
                      <input 
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Ex: Danilo Albuquerque"
                        className={`bg-preto/80 border text-xs text-branco px-4 py-3 rounded-xl focus:outline-none focus:border-coral transition-colors ${
                          errors.name ? 'border-coral/80 bg-coral/5' : 'border-vinho/40'
                        }`}
                      />
                      {errors.name && (
                        <span className="text-[10px] font-mono text-coral flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.name}
                        </span>
                      )}
                    </div>

                    {/* E-mail Comercial */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-[11px] font-mono text-branco uppercase tracking-wide">
                        E-mail Comercial *
                      </label>
                      <input 
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Ex: diretor@suaempresa.com"
                        className={`bg-preto/80 border text-xs text-branco px-4 py-3 rounded-xl focus:outline-none focus:border-coral transition-colors ${
                          errors.email ? 'border-coral/80 bg-coral/5' : 'border-vinho/40'
                        }`}
                      />
                      {errors.email && (
                        <span className="text-[10px] font-mono text-coral flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </span>
                      )}
                    </div>

                  </div>

                  {/* DOUBLE GRID - WhatsApp & Empresa */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* WhatsApp */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className="text-[11px] font-mono text-branco uppercase tracking-wide">
                        WhatsApp Corporativo *
                      </label>
                      <input 
                        type="text"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        placeholder="(21) 99999-9999"
                        className={`bg-preto/80 border text-xs text-branco px-4 py-3 rounded-xl focus:outline-none focus:border-coral transition-colors ${
                          errors.phone ? 'border-coral/80 bg-coral/5' : 'border-vinho/40'
                        }`}
                      />
                      {errors.phone && (
                        <span className="text-[10px] font-mono text-coral flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.phone}
                        </span>
                      )}
                    </div>

                    {/* Nome da Empresa */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="company" className="text-[11px] font-mono text-branco uppercase tracking-wide">
                        Nome da Empresa / Marca *
                      </label>
                      <input 
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Ex: LogTech Soluções"
                        className={`bg-preto/80 border text-xs text-branco px-4 py-3 rounded-xl focus:outline-none focus:border-coral transition-colors ${
                          errors.company ? 'border-coral/80 bg-coral/5' : 'border-vinho/40'
                        }`}
                      />
                      {errors.company && (
                        <span className="text-[10px] font-mono text-coral flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.company}
                        </span>
                      )}
                    </div>

                  </div>

                  {/* Dropdown - Segmento de Atuação */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="segment" className="text-[11px] font-mono text-branco uppercase tracking-wide">
                      Segmento de Atuação *
                    </label>
                    <select
                      id="segment"
                      name="segment"
                      value={formData.segment}
                      onChange={handleInputChange}
                      className={`bg-preto/85 border text-xs text-branco px-3 py-3 rounded-xl focus:outline-none focus:border-coral cursor-pointer ${
                        errors.segment ? 'border-coral/80 bg-coral/5' : 'border-vinho/40'
                      }`}
                    >
                      <option value="">Selecione...</option>
                      {segments.map((seg, index) => (
                        <option key={index} value={seg} className="bg-preto text-branco">{seg}</option>
                      ))}
                    </select>
                    {errors.segment && (
                      <span className="text-[10px] font-mono text-coral flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.segment}
                      </span>
                    )}
                  </div>

                  {/* DOUBLE SELECT GRID - Faturamento & Verba Tráfego */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Faturamento */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="revenueRange" className="text-[11px] font-mono text-branco uppercase tracking-wide">
                        Faturamento Mensal Médio *
                      </label>
                      <select
                        id="revenueRange"
                        name="revenueRange"
                        value={formData.revenueRange}
                        onChange={handleInputChange}
                        className={`bg-preto/85 border text-xs text-branco px-3 py-3 rounded-xl focus:outline-none focus:border-coral cursor-pointer ${
                          errors.revenueRange ? 'border-coral/80 bg-coral/5' : 'border-vinho/40'
                        }`}
                      >
                        <option value="">Selecione...</option>
                        {revenues.map((rev, idx) => (
                          <option key={idx} value={rev} className="bg-preto text-branco">{rev}</option>
                        ))}
                      </select>
                      {errors.revenueRange && (
                        <span className="text-[10px] font-mono text-coral flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.revenueRange}
                        </span>
                      )}
                    </div>

                    {/* Verba Tráfego */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="trafficBudget" className="text-[11px] font-mono text-branco uppercase tracking-wide">
                        Verba Mensal de Mídia Disponível *
                      </label>
                      <select
                        id="trafficBudget"
                        name="trafficBudget"
                        value={formData.trafficBudget}
                        onChange={handleInputChange}
                        className={`bg-preto/85 border text-xs text-branco px-3 py-3 rounded-xl focus:outline-none focus:border-coral cursor-pointer ${
                          errors.trafficBudget ? 'border-coral/80 bg-coral/5' : 'border-vinho/40'
                        }`}
                      >
                        <option value="">Selecione...</option>
                        {budgets.map((bud, idx) => (
                          <option key={idx} value={bud} className="bg-preto text-branco">{bud}</option>
                        ))}
                      </select>
                      {errors.trafficBudget && (
                        <span className="text-[10px] font-mono text-coral flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.trafficBudget}
                        </span>
                      )}
                    </div>

                  </div>

                  {/* Gargalos qualitativos Textarea */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-[11px] font-mono text-branco uppercase tracking-wide">
                      Quais os principais desafios que impedem sua escala hoje? *
                    </label>
                    <textarea 
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Ex: Geramos muitos cliques em nossos anúncios, mas a taxa de agendamento do nosso time de vendas pelo WhatsApp está muito baixa..."
                      className={`bg-preto/80 border text-xs text-branco px-4 py-3 rounded-xl focus:outline-none focus:border-coral resize-none transition-colors ${
                        errors.message ? 'border-coral/80 bg-coral/5' : 'border-vinho/40'
                      }`}
                    />
                    {errors.message && (
                      <span className="text-[10px] font-mono text-coral flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.message}
                      </span>
                    )}
                  </div>

                  <div className="pt-4 border-t border-vinho/25 flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <span className="text-[10px] text-cinza-texto/50 font-mono flex items-center gap-1 leading-none">
                      <ShieldCheck className="w-3.5 h-3.5 text-coral/80" /> Seus dados comerciais estão protegidos LGPD.
                    </span>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-coral text-branco font-semibold text-xs py-4 px-8 rounded-full hover:bg-coral/90 transition-all cursor-pointer select-none shadow-lg origin-center active:scale-[0.98] disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-branco border-t-transparent rounded-full animate-spin" />
                          Auditando Métricas...
                        </>
                      ) : (
                        <>
                          Solicitar Reunião de 30m
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>

                </form>
              </div>

            </motion.div>
          ) : (
            
            // --- SUCCESS SUBMIT VIEW ---
            <motion.div
              key="contact-success-layout"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto text-center py-12 md:py-20 flex flex-col items-center gap-6"
            >
              <div className="w-20 h-20 rounded-full bg-coral/10 border-2 border-coral flex items-center justify-center animate-pulse">
                <CheckCircle className="w-10 h-10 text-coral" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-coral uppercase tracking-widest bg-vinho/40 border border-vinho/60 px-3 py-1 rounded-full">
                  DADOS ENVIADOS COM SUCESSO
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-branco uppercase tracking-tight">
                  PRÉ-FILTRO QUALIFICADO!
                </h2>
                <p className="text-xs sm:text-sm text-cinza-texto/90 max-w-lg leading-relaxed mx-auto">
                  Perfeito, João! Analisamos a ficha estratégica da empresa <strong>{formData.company}</strong> ({formData.segment}). Sua verba e faturamento se encaixam no nosso playbook.
                </p>
              </div>

              {/* Dynamic Interactive Response Card */}
              <div className="bg-[#050203] border border-vinho/40 rounded-3xl p-6 md:p-8 w-full text-left space-y-4 my-4">
                <span className="text-[10px] font-mono text-coral uppercase tracking-wider block font-bold">
                  SÍNTESE DA SUA FICHA OPERACIONAL
                </span>
                
                <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-cinza-texto/50 block">Proprietário:</span>
                    <span className="text-branco">{formData.name}</span>
                  </div>
                  <div>
                    <span className="text-cinza-texto/50 block">Marca Cadastrada:</span>
                    <span className="text-branco">{formData.company}</span>
                  </div>
                  <div>
                    <span className="text-cinza-texto/50 block">Média Faturamento:</span>
                    <span className="text-branco">{formData.revenueRange}</span>
                  </div>
                  <div>
                    <span className="text-cinza-texto/50 block">Media CPL Atual:</span>
                    <span className="text-branco">Sob Auditoria</span>
                  </div>
                </div>

                <div className="border-t border-vinho/20 pt-4 text-xs">
                  <span className="text-cinza-texto/50 font-mono block mb-1">Diagnóstico Qualitativo Inicial:</span>
                  <p className="text-cinza-texto/85 italic leading-relaxed font-sans mt-1">
                    "{formData.message}"
                  </p>
                </div>
              </div>

              {/* Call to Action layout options */}
              <div className="space-y-4 w-full max-w-md pt-4">
                <div className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                  Para acelerar seu atendimento e falar diretamente com o Roberto Moreira agora mesmo, clique nos canais oficiais abaixo:
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-coral text-branco font-semibold text-xs uppercase tracking-widest py-4.5 rounded-full hover:bg-coral/90 transition-all text-center"
                  >
                    Chamar no WhatsApp
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="https://calendly.com/robertomoreira/30min"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 border border-vinho text-cinza-texto hover:text-branco font-semibold text-xs uppercase tracking-widest py-4.5 rounded-full hover:bg-vinho/20 transition-all text-center"
                  >
                    Agendar Horário
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      company: '',
                      segment: '',
                      revenueRange: '',
                      trafficBudget: '',
                      message: ''
                    });
                  }}
                  className="text-xs font-mono text-coral/80 hover:text-branco transition-colors uppercase tracking-widest pt-2 cursor-pointer select-none"
                >
                  [ Enviar outro pré-cadastro ]
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>

    </div>
  );
}
