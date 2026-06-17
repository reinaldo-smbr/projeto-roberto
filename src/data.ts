/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BlogArticle, CaseHighlight, Testimonial } from './types';

export const CASE_HIGHLIGHTS: CaseHighlight[] = [
  {
    id: "case-bula-express",
    title: "Escalando o faturamento sem inflar o orçamento de anúncios",
    client: "Bula Express",
    segment: "E-commerce de Cosméticos",
    metricValue: "+324% ROI",
    metricLabel: "aumento de faturamento em 6 meses",
    brief: "A empresa estava presa no 'vício do tráfego pago direto' sem retenção. Implementamos funil de e-mail marketing nativo e reajuste de precificação estratégica.",
    fullStory: "A Bula Express gastava R$ 30k/mês em Facebook Ads para vender produtos de margem baixa. O CAC estava igualando o LTV. Reestruturamos a oferta criando pacotes (bundles), ativamos automações automáticas baseadas em comportamento de compra e renegociamos frete corporativo. O resultado foi um aumento brutal na margem geral e uma receita previsível sem precisar dobrar o investimento em mídia."
  },
  {
    id: "case-clinica-concept",
    title: "Auditoria de funil e qualificação de leads de alto padrão",
    client: "Concept Odontologia",
    segment: "Serviços de Saúde Premium",
    metricValue: "R$ 420k+",
    metricLabel: "em novos contratos fechados",
    brief: "O comercial recebia centenas de contatos desqualificados querendo apenas 'preço'. Filtramos a atração e criamos um fluxo automatizado de qualificação prévia.",
    fullStory: "Eliminamos a campanha de 'agende sua consulta grátis' que atraía curiosos e gerava faltas. Criamos anúncios focados em soluções complexas (implantes e reabilitação estética), integrando um pré-filtro interativo de 4 perguntas pelo WhatsApp. O time comercial passou a ligar apenas para leads que tinham orçamento aprovado e real necessidade."
  },
  {
    id: "case-tech-solutions",
    title: "Governança de marketing e implantação de OKRs de crescimento",
    client: "LogTech Brasil",
    segment: "SaaS Enterprise / B2B",
    metricValue: "-42% CAC",
    metricLabel: "redução no custo de aquisição de clientes",
    brief: "Transição do marketing conceitual para o marketing focado em receita. Alinhamos vendas e conteúdo produzindo materiais técnicos ricos para decisores (C-Level).",
    fullStory: "A LogTech perdia dinheiro com posts de redes sociais aleatórios desenvolvidos por agências tradicionais. Mudamos o foco 100% para SEO estratégico estruturado e parcerias com associações comerciais. Implantamos relatórios semanais que cruzam diretamente leads gerados x reuniões de vendas agendadas, eliminando métricas de vaidade como 'geração de likes' e focando puramente em Pipeline."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    quote: "O Roberto não é a agência que te promete o mundo e entrega curtidas. Ele sentou comigo, analisou nossos custos de embalagem, estoque e margem de contribuição. Sem isso, o tráfego seria apenas desperdício de dinheiro. Hoje entendemos cada centavo gasto.",
    author: "Danilo Albuquerque",
    role: "Diretor Geral",
    company: "Bula Express",
    metricResult: "3.2x mais lucro real"
  },
  {
    id: "test-2",
    quote: "Contratar o Roberto Moreira foi o fim da caótica 'caixa-preta' do marketing digital na nossa clínica. Pela primeira vez, temos um painel simples que nos mostra de onde veio cada paciente e qual foi o retorno real sobre o investimento semanal.",
    author: "Dra. Letícia Lemos",
    role: "Fundadora",
    company: "Concept Odontologia",
    metricResult: "Retorno em 45 dias"
  },
  {
    id: "test-3",
    quote: "O marketing tradicional ama falar termos complexos para esconder que não sabe ler planilha. O Roberto fala português simples, mas entrega governança de nível sênior. O melhor investimento corporativo que realizamos no ano.",
    author: "Marcelo Peixoto",
    role: "CEO",
    company: "LogTech Brasil",
    metricResult: "Economia de R$ 180k/ano"
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "o-vicio-do-trafego-pago-por-que-sua-empresa-vai-quebrar-mesmo-com-roas-alto",
    title: "O vício do tráfego pago: por que sua empresa pode quebrar mesmo com ROAS de 4.0",
    category: "Estratégia",
    description: "Seu analista de marketing diz que o retorno sobre investimento em anúncios está excelente, mas a conta bancária continua vazia? Venha entender o perigo do Retorno Estático.",
    date: "12 de Maio, 2026",
    readTime: "6 min de leitura",
    author: "Roberto Moreira",
    content: "Tráfego pago sem olhar para a margem de contribuição é o caminho mais rápido para quebrar uma operação saudável. O ROAS do painel desconsidera custos operacionais, impostos e devoluções. Se a sua margem líquida for baixa, um ROAS alto ainda pode significar prejuízo real."
  },
  {
    slug: "marketing-para-leigos-o-guia-sem-frescura-para-empresarios-reais",
    title: "Marketing para leigos de verdade: o guia sem frescura para empresários analógicos",
    category: "Cultura Comercial",
    description: "Você não precisa saber programar ou configurar pixel. Você precisa dominar apenas três letrinhas: CAC, LTV e Churn. Vamos decifrar sem jargão e com analogias do cotidiano.",
    date: "28 de Abril, 2026",
    readTime: "8 min de leitura",
    author: "Roberto Moreira",
    content: "Pense no seu negócio como um balde. O marketing enche o balde com água, mas se o balde tiver furos (atendimento ruim, produto fraco, falta de recompra), você vai passar a vida inteira gastando mais água para manter o balde cheio. Vamos focar primeiro em tapar os furos antes de abrir a torneira."
  },
  {
    slug: "a-verdade-estatistica-que-as-agencias-escondem-da-sua-empresa",
    title: "A verdade estatística que as agências de marketing tradicional escondem de você",
    category: "Governança",
    description: "Por que as agências insistem em mandar relatórios cheios de 'alcance', 'impressões' e 'engajamento' quando você deveria estar olhando para o seu Pipeline e Custo de Aquisição.",
    date: "15 de Março, 2026",
    readTime: "10 min de leitura",
    author: "Roberto Moreira",
    content: "Visualizações de posts não pagam o salário dos seus colaboradores. Paramos de olhar para engajamento efêmero e passamos a metrificar a jornada completa do lead desde o clique inicial na busca orgânica até a assinatura de contrato comercial com o time de vendas."
  }
];
