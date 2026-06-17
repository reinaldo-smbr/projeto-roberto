/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Route = 
  | 'home' 
  | 'quem-eu-sou' 
  | 'cases' 
  | 'blog' 
  | 'calculadora-roi' 
  | 'contato' 
  | 'politica-de-privacidade' 
  | 'termos';

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  description: string;
  date: string;
  readTime: string;
  author: string;
  image?: string;
  content?: string;
}

export interface CaseHighlight {
  id: string;
  title: string;
  client: string;
  segment: string;
  metricValue: string;
  metricLabel: string;
  brief: string;
  fullStory?: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metricResult?: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  phone: string;
  companyUrl?: string;
  message: string;
  revenueRange: string;
}
