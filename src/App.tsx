/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Palette, 
  Cpu, 
  ShieldCheck, 
  ArrowRight, 
  Check, 
  ExternalLink, 
  Copy, 
  FileText, 
  CheckCircle2, 
  MessageSquare, 
  HelpCircle, 
  Send, 
  Calendar, 
  Clock, 
  Users, 
  ChevronRight, 
  Sparkles, 
  Code, 
  Image as ImageIcon, 
  Terminal, 
  Info,
  Network,
  Zap,
  Target,
  FileCheck2,
  Lock,
  Layers,
  PhoneCall
} from 'lucide-react';

import { VerticalType, LeadFormData, SimulatorSelection } from './types.ts';
import { BRANDS_DATA, MOOD_DIFFERENTIALS, PROMPTS_DATA } from './data.ts';

export default function App() {
  // Current active view: 'hub' (Live Hub), 'copys' (Manual de Copywriting), 'prompts' (Editor de Prompts de IA)
  const [activeTab, setActiveTab] = useState<'hub' | 'copys' | 'prompts'>('hub');
  
  // Expandable services cards state (Hub view)
  const [expandedVertical, setExpandedVertical] = useState<VerticalType | null>(null);

  // Clipboard copies state tracker (to show "Copiado!" in real-time)
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Copier helper
  const handleCopyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#111111] text-gray-200 font-sans selection:bg-[#9EF01A] selection:text-black antialiased relative overflow-x-hidden">
      
      {/* Background glowing particles simulation / elements */}
      <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] rounded-full bg-[#9EF01A]/5 blur-[120px] glow-bg"></div>
        <div className="absolute top-1/4 -right-20 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[120px] glow-bg"></div>
      </div>

      {/* TOP SYSTEM STATUS BAR */}
      <div className="bg-[#181818] border-b border-[#262626] py-2 px-4 text-xs z-10 relative">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 font-mono text-gray-500">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#9EF01A] animate-pulse"></span>
            <span>GRUPO DINAMIC HUB • PORTAL DO AMBIENTE ADMNISTRATIVO</span>
          </div>
          <div className="flex items-center gap-4">
            <span>BH - BELO HORIZONTE, MG</span>
            <span className="hidden md:inline">|</span>
            <span>DOMÍNIO MÃE: <strong className="text-gray-300">dinamic.com.br</strong></span>
          </div>
        </div>
      </div>

      {/* HEADER / NAVIGATION */}
      <header className="sticky top-0 bg-[#161616]/95 backdrop-blur-md border-b border-[#2D2D2D] z-30 transition-shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* GEOMETRIC BRAND LOGO (Fidelidade Absoluta 100% SVG) */}
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <div className="flex items-center gap-1 select-none">
                {/* Geometrical customized high-tech SVG replicating "DINAMIC" perfectly */}
                <svg width="220" height="30" viewBox="0 0 390 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="filter drop-shadow-[0_0_12px_rgba(158,240,26,0.45)]">
                  {/* D */}
                  <path d="M 10 10 L 38 10 A 20 20 0 0 1 58 30 A 20 20 0 0 1 38 50 L 10 50 Z M 22 20 L 36 20 A 10 10 0 0 1 46 30 A 10 10 0 0 1 36 40 L 22 40 Z" fill="#9EF01A" />
                  {/* I */}
                  <rect x="74" y="10" width="12" height="40" fill="#9EF01A" />
                  {/* N */}
                  <path d="M 102 50 L 102 10 L 114 10 L 138 38 L 138 10 L 150 10 L 150 50 L 138 50 L 114 22 L 114 50 Z" fill="#9EF01A" />
                  {/* A */}
                  <path d="M 190 10 L 214 50 L 200 50 L 190 32 L 180 50 L 166 50 Z" fill="#9EF01A" />
                  {/* M */}
                  <path d="M 230 50 L 230 10 L 242 10 L 257 32 L 272 10 L 284 10 L 284 50 L 272 50 L 272 26 L 257 44 L 242 26 L 242 50 Z" fill="#9EF01A" />
                  {/* I */}
                  <rect x="300" y="10" width="12" height="40" fill="#9EF01A" />
                  {/* C */}
                  <path d="M 374 10 L 348 10 A 20 20 0 0 0 328 30 A 20 20 0 0 0 348 50 L 374 50 L 374 38 L 348 38 A 8 8 0 0 1 340 30 A 8 8 0 0 1 348 22 L 374 22 Z" fill="#9EF01A" />
                </svg>
              </div>
              <span className="font-mono text-[9px] text-[#9EF01A] tracking-[0.25em] pl-1 uppercase opacity-80 mt-1">
                Ecossistema Empresarial Unificado
              </span>
            </div>
          </div>

          {/* VIEW SWITCHER / MAIN DASHBOARD NAV */}
          <nav className="flex items-center bg-[#1B1B1B] p-1.5 rounded-full border border-[#2D2D2D] w-full md:w-auto overflow-x-auto scroller-none max-w-full">
            <button
              onClick={() => setActiveTab('hub')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-full cursor-pointer transition-all duration-300 whitespace-nowrap ${
                activeTab === 'hub'
                  ? 'bg-[#9EF01A] text-black shadow-md shadow-[#9EF01A]/10 font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Layers size={14} />
              Portal do Ecossistema
            </button>
            <button
              onClick={() => setActiveTab('copys')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-full cursor-pointer transition-all duration-300 whitespace-nowrap ${
                activeTab === 'copys'
                  ? 'bg-[#9EF01A] text-black shadow-md shadow-[#9EF01A]/10 font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <FileCheck2 size={14} />
              Manual de Copywriting (Copy)
            </button>
            <button
              onClick={() => setActiveTab('prompts')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-full cursor-pointer transition-all duration-300 whitespace-nowrap ${
                activeTab === 'prompts'
                  ? 'bg-[#9EF01A] text-black shadow-md shadow-[#9EF01A]/10 font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Terminal size={14} />
              Prompts de IA
            </button>
          </nav>
        </div>
      </header>

      {/* RENDER ACTIVE TAB */}
      <main className="relative z-10">
        
        {/* ======================================= */}
        {/* TAB 1: HUB CENTRAL PORTAL CORPORATIVO  */}
        {/* ======================================= */}
        {activeTab === 'hub' && (
          <div>
            
            {/* HERO SECTION */}
            <section className="relative px-4 pt-16 pb-12 sm:pt-24 sm:pb-20 text-center max-w-5xl mx-auto">
              <div className="absolute top-10 left-1/2 -translate-x-1/2 w-48 h-1 bg-[#9EF01A]/30 rounded-full blur-md"></div>
              
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#1C1C1C] border border-[#2D2D2D] mb-6 text-gray-400 text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9EF01A] inline-block animate-ping"></span>
                <span>GRUPO DINAMIC INC. COGNITIVE ECOSYSTEM</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-medium text-white tracking-tight leading-tight mb-6">
                Da Identidade Visual à <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-300 to-[#9EF01A]">
                  Infraestrutura de Alta Performance
                </span>
              </h1>

              <p className="max-w-3xl mx-auto text-base sm:text-lg text-gray-400 font-light leading-relaxed mb-10">
                O Grupo Dinamic integra design estratégico, sistemas sob medida e segurança cibernética avançada para criar operações corporativas indestrutíveis e de alto impacto comercial. Conecte sua marca a ferramentas corporativas de ponta.
              </p>

              <div className="flex flex-wrap justify-center items-center gap-4 text-xs font-mono text-gray-500">
                <span className="flex items-center gap-1.5 bg-[#171717] px-3 py-1.5 rounded border border-[#262626]">
                  <Check className="text-[#9EF01A]" size={12} /> Design Estratégico
                </span>
                <span className="flex items-center gap-1.5 bg-[#171717] px-3 py-1.5 rounded border border-[#262626]">
                  <Check className="text-[#9EF01A]" size={12} /> Software Sob Medida
                </span>
                <span className="flex items-center gap-1.5 bg-[#171717] px-3 py-1.5 rounded border border-[#262626]">
                  <Check className="text-[#9EF01A]" size={12} /> Cibersegurança Ativa
                </span>
              </div>

              {/* Arrow navigation helper to action */}
              <div className="mt-12 flex justify-center">
                <a 
                  href="#escolha-solucao" 
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#9EF01A] uppercase tracking-wider hover:text-white transition-colors duration-300"
                >
                  Selecionar Vertical Corporativa
                  <span className="animate-bounce inline-block">↓</span>
                </a>
              </div>
            </section>

            {/* THREE VERTICAL CARDS (THE HUB CENTRAL) */}
            <section id="escolha-solucao" className="max-w-7xl mx-auto px-4 py-16 border-t border-[#222222]">
              <div className="text-center mb-16">
                <h2 className="text-2xl sm:text-3xl font-display font-medium text-white mb-4">
                  Escolha Sua Solução Dinamic
                </h2>
                <p className="text-gray-400 max-w-xl mx-auto text-sm">
                  Três ramificações independentes operando integradas sob o mesmo selo de excelência tecnológica. Navegue para o portal de sua necessidade.
                </p>
              </div>

              {/* Large grid with 3 cards */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* VERTICAL 1: SOLUÇÕES CRIATIVAS */}
                <div 
                  className={`bg-[#171717] rounded-2xl border transition-all duration-500 flex flex-col justify-between overflow-hidden relative group ${
                    expandedVertical === VerticalType.CREATIVE 
                      ? 'border-[#9EF01A] shadow-lg shadow-[#9EF01A]/5 ring-1 ring-[#9EF01A]/30' 
                      : 'border-[#2D2D2D] hover:border-[#9EF01A]/50 hover:shadow-lg hover:shadow-black/60'
                  }`}
                >
                  <div className="p-8">
                    {/* Floating decoration indicator */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#9EF01A]/5 to-transparent rounded-tr-2xl pointer-events-none group-hover:from-[#9EF01A]/10 transition-colors"></div>
                    
                    {/* Icon and Subtitle Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#9EF01A]/10 border border-[#9EF01A]/20 flex items-center justify-center text-[#9EF01A]">
                        <Palette size={22} />
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest bg-zinc-800/40 px-2.5 py-1 rounded-full">
                        Comunicação & Craft
                      </span>
                    </div>

                    {/* Meta Domain and Brand Title */}
                    <div className="font-mono text-xs text-[#9EF01A] font-semibold tracking-wider mb-2">
                      dinamicsolucoescriativas.com.br
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-medium text-white mb-3">
                      Soluções Criativas
                    </h3>
                    <p className="text-zinc-400 text-sm font-light leading-relaxed mb-6">
                      Grafica rápida premium, elaboração de artes inteligentes e impressos corporativos de altos e grandes formatos de plotagem matemática.
                    </p>

                    {/* Key Services bullets (Synthesized & Clean style) */}
                    <div className="space-y-3 mb-8 border-t border-[#262626] pt-6">
                      <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="text-[#9EF01A] shrink-0 mt-0.5" size={14} />
                        <span>Gráfica Rápida com papelaria especial e crachás corporativos</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="text-[#9EF01A] shrink-0 mt-0.5" size={14} />
                        <span>Confecção de banners gigantes e panfletagem de alta tiragem</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="text-[#9EF01A] shrink-0 mt-0.5" size={14} />
                        <span>Plotagem cirúrgica de grandes projetos CAD/Engenharia</span>
                      </div>
                    </div>

                    {/* Expandable trigger to view options */}
                    <button 
                      onClick={() => setExpandedVertical(expandedVertical === VerticalType.CREATIVE ? null : VerticalType.CREATIVE)}
                      className="text-xs font-mono text-[#9EF01A] mb-4 hover:underline block cursor-pointer"
                    >
                      {expandedVertical === VerticalType.CREATIVE ? 'Ocultar Detalhes dos Serviços ↑' : 'Ver Grade de Serviços Integrada ↓'}
                    </button>

                    {/* Expanded services state panel */}
                    {expandedVertical === VerticalType.CREATIVE && (
                      <div className="bg-[#1D1D1D] rounded-xl p-4 border border-[#2D2D2D] mb-6 space-y-4 animate-fadeIn">
                        <h4 className="text-xs font-mono text-white tracking-wider border-b border-zinc-800 pb-2">PORTFÓLIO E DISPONIBILIDADE DO DESIGN:</h4>
                        {BRANDS_DATA[VerticalType.CREATIVE].services.map(srv => (
                          <div key={srv.id} className="text-xs">
                            <strong className="text-zinc-200 block mb-0.5 font-medium">{srv.name}</strong>
                            <p className="text-zinc-500 mb-1 leading-relaxed">{srv.description}</p>
                            <span className="text-[10px] font-mono text-[#9EF01A] bg-[#9EF01A]/5 border border-[#9EF01A]/15 px-1.5 py-0.5 rounded">Prazo: {srv.estimatedDays}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Operational Footer action container */}
                  <div className="p-8 pt-0 border-t border-[#262626] bg-[#1a1a1a]/40 mt-auto flex flex-col gap-3">
                    
                    {/* Primary client interaction: Redirect button to simulated brand domain */}
                    <a 
                      href="https://dinamicsolucoescriativas.com.br" 
                      onClick={(e) => {
                        e.preventDefault();
                        alert('Navegando simulataneamente para o portal exclusivo: dinamicsolucoescriativas.com.br');
                      }}
                      className="w-full inline-flex items-center justify-between px-5 py-3 rounded-lg bg-[#9EF01A] text-black font-semibold text-xs uppercase tracking-wider hover:bg-[#8ee015] transition-all duration-300 shadow-md shadow-[#9EF01A]/10 group"
                    >
                      Acessar Portal Completo
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </a>

                    {/* WHATSAPP RAPIDO CTAs */}
                    <a 
                      href="https://api.whatsapp.com/send?phone=5531985902568&text=Ol%C3%A1%2C%20vi%20o%20portal%20m%C3%A3e%20do%20Grupo%20Dinamic%20e%20gostaria%20de%20um%20or%C3%A7amento%20para%20a%20parte%20de%20Solu%C3%A7%C3%B5es%20Criativas%20e%20Gr%C3%A1fica." 
                      target="_blank"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#2D2D2D] hover:border-zinc-500 text-zinc-300 font-mono text-xs hover:text-white transition-all bg-[#1c1c1c]/10"
                    >
                      <PhoneCall size={12} className="text-[#9EF01A]" />
                      WhatsApp: (31) 98590-2568
                    </a>
                  </div>
                </div>

                {/* VERTICAL 2: SISTEMAS WEB */}
                <div 
                  className={`bg-[#171717] rounded-2xl border transition-all duration-500 flex flex-col justify-between overflow-hidden relative group ${
                    expandedVertical === VerticalType.SYSTEMS 
                      ? 'border-cyan-400 shadow-lg shadow-cyan-400/5 ring-1 ring-cyan-400/30' 
                      : 'border-[#2D2D2D] hover:border-cyan-400/50 hover:shadow-lg hover:shadow-black/60'
                  }`}
                >
                  <div className="p-8">
                    {/* Floating decoration indicator */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-400/5 to-transparent rounded-tr-2xl pointer-events-none group-hover:from-cyan-400/10 transition-colors"></div>

                    {/* Icon and Subtitle Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
                        <Cpu size={22} />
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest bg-zinc-800/40 px-2.5 py-1 rounded-full">
                        Web Engineering
                      </span>
                    </div>

                    {/* Meta Domain and Brand Title */}
                    <div className="font-mono text-xs text-cyan-400 font-semibold tracking-wider mb-2">
                      dinamicsistemas.com.br
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-medium text-white mb-3">
                      Sistemas Web Customizados
                    </h3>
                    <p className="text-zinc-400 text-sm font-light leading-relaxed mb-6">
                      Desenvolvimento de softwares robustos sob medida. Hub financeiro, DRE automatizado, pátio de controle de veículos, clínicas médicas e e-commerce avançados.
                    </p>

                    {/* Key Services bullets (Synthesized & Clean style) */}
                    <div className="space-y-3 mb-8 border-t border-[#262626] pt-6">
                      <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="text-cyan-400 shrink-0 mt-0.5" size={14} />
                        <span>Painel Financeiro Integrado com Fluxo de Caixa e Balanço</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="text-cyan-400 shrink-0 mt-0.5" size={14} />
                        <span>Sistemas especializados e ERPs de Compra Web integrada</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="text-cyan-400 shrink-0 mt-0.5" size={14} />
                        <span>Lojas virtuais escaláveis prontas para alta cotação diária</span>
                      </div>
                    </div>

                    {/* Expandable trigger to view options */}
                    <button 
                      onClick={() => setExpandedVertical(expandedVertical === VerticalType.SYSTEMS ? null : VerticalType.SYSTEMS)}
                      className="text-xs font-mono text-cyan-400 mb-4 hover:underline block cursor-pointer"
                    >
                      {expandedVertical === VerticalType.SYSTEMS ? 'Ocultar Detalhes dos Softwares ↑' : 'Ver Grade de Serviços Integrada ↓'}
                    </button>

                    {/* Expanded services state panel */}
                    {expandedVertical === VerticalType.SYSTEMS && (
                      <div className="bg-[#1D1D1D] rounded-xl p-4 border border-[#2D2D2D] mb-6 space-y-4 animate-fadeIn">
                        <h4 className="text-xs font-mono text-white tracking-wider border-b border-zinc-800 pb-2">CATÁLOGO DE SOFTWRES DISPONÍVEL:</h4>
                        {BRANDS_DATA[VerticalType.SYSTEMS].services.map(srv => (
                          <div key={srv.id} className="text-xs">
                            <strong className="text-zinc-200 block mb-0.5 font-medium">{srv.name}</strong>
                            <p className="text-zinc-500 mb-1 leading-relaxed">{srv.description}</p>
                            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-400/5 border border-cyan-400/15 px-1.5 py-0.5 rounded">Desenvolvimento: {srv.estimatedDays}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Operational Footer action container */}
                  <div className="p-8 pt-0 border-t border-[#262626] bg-[#1a1a1a]/40 mt-auto flex flex-col gap-3">
                    
                    {/* Primary client interaction: Redirect button to simulated brand domain */}
                    <a 
                      href="https://dinamicsistemas.com.br" 
                      onClick={(e) => {
                        e.preventDefault();
                        alert('Navegando simulataneamente para o portal exclusivo: dinamicsistemas.com.br');
                      }}
                      className="w-full inline-flex items-center justify-between px-5 py-3 rounded-lg bg-cyan-500 text-black font-semibold text-xs uppercase tracking-wider hover:bg-cyan-400 transition-all duration-300 shadow-md shadow-cyan-500/10 group"
                    >
                      Acessar Portal Completo
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </a>

                    {/* WHATSAPP RAPIDO CTAs */}
                    <a 
                      href="https://api.whatsapp.com/send?phone=5531985902568&text=Ol%C3%A1%2C%20vi%20o%20portal%20do%20Grupo%20Dinamic%20e%20gostaria%20de%20um%20or%C3%A7amento%20para%20Sistemas%20Web%20Customizados%20e%20Software." 
                      target="_blank"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#2D2D2D] hover:border-zinc-500 text-zinc-300 font-mono text-xs hover:text-white transition-all bg-[#1c1c1c]/10"
                    >
                      <PhoneCall size={12} className="text-cyan-400" />
                      WhatsApp: (31) 98590-2568
                    </a>
                  </div>
                </div>

                {/* VERTICAL 3: INFRAESTRUTURA & SEGURANÇA */}
                <div 
                  className={`bg-[#171717] rounded-2xl border transition-all duration-500 flex flex-col justify-between overflow-hidden relative group ${
                    expandedVertical === VerticalType.CONNECT 
                      ? 'border-emerald-400 shadow-lg shadow-emerald-400/5 ring-1 ring-emerald-400/30' 
                      : 'border-[#2D2D2D] hover:border-emerald-400/50 hover:shadow-lg hover:shadow-black/60'
                  }`}
                >
                  <div className="p-8">
                    {/* Floating decoration indicator */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-400/5 to-transparent rounded-tr-2xl pointer-events-none group-hover:from-emerald-400/10 transition-colors"></div>

                    {/* Icon and Subtitle Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400">
                        <ShieldCheck size={22} />
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest bg-zinc-800/40 px-2.5 py-1 rounded-full">
                        Secure Infrastructure
                      </span>
                    </div>

                    {/* Meta Domain and Brand Title */}
                    <div className="font-mono text-xs text-emerald-400 font-semibold tracking-wider mb-2">
                      dinamicconect.com.br
                    </div>
                    <h3 className="text-xl sm:text-2xl font-display font-medium text-white mb-3">
                      Infraestrutura & Segurança
                    </h3>
                    <p className="text-zinc-400 text-sm font-light leading-relaxed mb-6">
                      Montagem e administração de ambientes críticos monitorados de TI. Cibersegurança, roteamento, WiFi Mesh corporativo redundante de amplo espectro e firewalls fortes.
                    </p>

                    {/* Key Services bullets (Synthesized & Clean style) */}
                    <div className="space-y-3 mb-8 border-t border-[#262626] pt-6">
                      <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="text-emerald-400 shrink-0 mt-0.5" size={14} />
                        <span>Auditoria cibernética completa com firewalls de última geração</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="text-emerald-400 shrink-0 mt-0.5" size={14} />
                        <span>Segurança corporativa redundante de WiFi e mitigação de perdas</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <Check className="text-emerald-400 shrink-0 mt-0.5" size={14} />
                        <span>Túneis e acessos criptografados em escritórios remotos (VPNs)</span>
                      </div>
                    </div>

                    {/* Expandable trigger to view options */}
                    <button 
                      onClick={() => setExpandedVertical(expandedVertical === VerticalType.CONNECT ? null : VerticalType.CONNECT)}
                      className="text-xs font-mono text-emerald-400 mb-4 hover:underline block cursor-pointer"
                    >
                      {expandedVertical === VerticalType.CONNECT ? 'Ocultar Detalhes da Segurança ↑' : 'Ver Grade de Serviços Integrada ↓'}
                    </button>

                    {/* Expanded services state panel */}
                    {expandedVertical === VerticalType.CONNECT && (
                      <div className="bg-[#1D1D1D] rounded-xl p-4 border border-[#2D2D2D] mb-6 space-y-4 animate-fadeIn">
                        <h4 className="text-xs font-mono text-white tracking-wider border-b border-zinc-800 pb-2">LINHA DE INFRAESTRUTURA ATIVA:</h4>
                        {BRANDS_DATA[VerticalType.CONNECT].services.map(srv => (
                          <div key={srv.id} className="text-xs">
                            <strong className="text-zinc-200 block mb-0.5 font-medium">{srv.name}</strong>
                            <p className="text-zinc-500 mb-1 leading-relaxed">{srv.description}</p>
                            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-400/5 border border-emerald-400/15 px-1.5 py-0.5 rounded">Implementação: {srv.estimatedDays}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Operational Footer action container */}
                  <div className="p-8 pt-0 border-t border-[#262626] bg-[#1a1a1a]/40 mt-auto flex flex-col gap-3">
                    
                    {/* Primary client interaction: Redirect button to simulated brand domain */}
                    <a 
                      href="https://dinamicconect.com.br" 
                      onClick={(e) => {
                        e.preventDefault();
                        alert('Navegando simulataneamente para o portal exclusivo: dinamicconect.com.br');
                      }}
                      className="w-full inline-flex items-center justify-between px-5 py-3 rounded-lg bg-emerald-500 text-black font-semibold text-xs uppercase tracking-wider hover:bg-emerald-400 transition-all duration-300 shadow-md shadow-emerald-500/10 group"
                    >
                      Acessar Portal Completo
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </a>

                    {/* WHATSAPP RAPIDO CTAs */}
                    <a 
                      href="https://api.whatsapp.com/send?phone=5531985902568&text=Ol%C3%A1%2C%20vi%20o%20portal%20do%20Grupo%20Dinamic%20e%20gostaria%20de%20um%20or%C3%A7amento%20para%20Infraestrutura%2C%20Seguran%C3%A7a%20e%20Redes%20de%20TI." 
                      target="_blank"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#2D2D2D] hover:border-zinc-500 text-zinc-300 font-mono text-xs hover:text-white transition-all bg-[#1c1c1c]/10"
                    >
                      <PhoneCall size={12} className="text-emerald-400" />
                      WhatsApp: (31) 98590-2568
                    </a>
                  </div>
                </div>

              </div>
            </section>

          </div>
        )}

        {/* ======================================= */}
        {/* TAB 2: MANUAL DE COPYWRITING (COPYS)   */}
        {/* ======================================= */}
        {activeTab === 'copys' && (
          <div className="max-w-6xl mx-auto px-4 py-12">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-zinc-800 pb-6 mb-8 gap-4">
              <div>
                <span className="font-mono text-xs text-[#9EF01A] uppercase tracking-wider">Entregável Profissional 01</span>
                <h2 className="text-2xl sm:text-3xl font-display font-medium text-white mt-1">Manual Executivo de Copywriting</h2>
                <p className="text-zinc-500 text-xs mt-1">Textos de alta persuasão prontos para aplicação nos canais digitais do Grupo Dinamic.</p>
              </div>
              <span className="text-[10px] font-mono bg-zinc-800 px-3 py-1.5 rounded text-zinc-400 border border-zinc-700">IDIOMA: PORTUGUÊS (BR)</span>
            </div>

            {/* Grid of COPY Blocks */}
            <div className="space-y-8">
              
              {/* BRAND MASTER HEADLINES COPY */}
              <div className="bg-[#171717] border border-[#2D2D2D] rounded-2xl overflow-hidden shadow-xl">
                <div className="bg-[#1e1e1e] px-6 py-4 border-b border-[#2D2D2D] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#9EF01A]"></div>
                    <span className="font-mono text-xs font-bold text-zinc-300 uppercase">01. Grupo Dinamic — Domínio Mãe (Copy Principal)</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">dinamic.com.br</span>
                </div>
                
                <div className="p-6 sm:p-8 space-y-6">
                  
                  {/* Headline item */}
                  <div className="space-y-2 relative">
                    <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 uppercase">
                      <span>Headline Principal (Persuasiva)</span>
                      <button 
                        onClick={() => handleCopyToClipboard(
                          "Da Identidade Visual à Infraestrutura de Alta Performance: O Ecossistema que Impulsiona sua Empresa.", 
                          "h_main"
                        )}
                        className="text-[#9EF01A] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Copy size={10} /> {copiedId === 'h_main' ? 'Copiado!' : 'Copiar Texto'}
                      </button>
                    </div>
                    <div className="bg-[#121212] p-4 rounded-lg font-display text-white text-lg font-medium border border-zinc-900 leading-relaxed">
                      "Da Identidade Visual à Infraestrutura de Alta Performance: O Ecossistema que Impulsiona sua Empresa."
                    </div>
                  </div>

                  {/* Subhead Item */}
                  <div className="space-y-2 relative">
                    <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 uppercase">
                      <span>Subhead do Hub</span>
                      <button 
                        onClick={() => handleCopyToClipboard(
                          "O Grupo Dinamic integra design estratégico, sistemas sob medida e segurança cibernética avançada para criar operações corporativas indestrutíveis e de alto impacto comercial.", 
                          "s_main"
                        )}
                        className="text-[#9EF01A] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Copy size={10} /> {copiedId === 's_main' ? 'Copiado!' : 'Copiar Texto'}
                      </button>
                    </div>
                    <div className="bg-[#121212] p-4 rounded-lg text-xs leading-relaxed text-zinc-300 border border-zinc-900 font-light">
                      "O Grupo Dinamic integra design estratégico, sistemas sob medida e segurança cibernética avançada para criar operações corporativas indestrutíveis e de alto impacto comercial."
                    </div>
                  </div>

                </div>
              </div>

              {/* VERTICAL 1 COPY */}
              <div className="bg-[#171717] border border-[#2D2D2D] rounded-2xl overflow-hidden shadow-xl">
                <div className="bg-[#1e1e1e] px-6 py-4 border-b border-[#2D2D2D] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-lime-400"></div>
                    <span className="font-mono text-xs font-bold text-zinc-300 uppercase">02. Soluções Criativas (Comunicação)</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">dinamicsolucoescriativas.com.br</span>
                </div>
                
                <div className="p-6 sm:p-8 space-y-6">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-800 text-zinc-500 uppercase font-mono text-[9px]">
                        <th className="pb-3 w-1/4">Tipo de Copy</th>
                        <th className="pb-3">Conteúdo Detalhado</th>
                        <th className="pb-3 text-right">Ação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900">
                      <tr>
                        <td className="py-4 font-mono font-medium text-zinc-400">Positioning Slogan</td>
                        <td className="py-4 text-zinc-300 leading-relaxed pr-4">"A expressão visual da sua marca com precisão cirúrgica e qualidade premium."</td>
                        <td className="py-4 text-right">
                          <button 
                            onClick={() => handleCopyToClipboard("A expressão visual da sua marca com precisão cirúrgica e qualidade premium.", "c_sl_1")}
                            className="text-[#9EF01A] font-mono text-[10px] hover:underline cursor-pointer"
                          >
                            {copiedId === 'c_sl_1' ? 'Copiado!' : 'Copiar'}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-4 font-mono font-medium text-zinc-400">Bullet de Vendas 1</td>
                        <td className="py-4 text-zinc-300 leading-relaxed pr-4">"Transformamos ideias brutas em materiais institucionais de alto padrão que influenciam compradores."</td>
                        <td className="py-4 text-right">
                          <button 
                            onClick={() => handleCopyToClipboard("Transformamos ideias brutas em materiais institucionais de alto padrão que influenciam compradores.", "c_bl_1")}
                            className="text-[#9EF01A] font-mono text-[10px] hover:underline cursor-pointer"
                          >
                            {copiedId === 'c_bl_1' ? 'Copiado!' : 'Copiar'}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-4 font-mono font-medium text-zinc-400">Bullet de Vendas 2</td>
                        <td className="py-4 text-zinc-300 leading-relaxed pr-4">"Grafica rápida inteligente com plotagem engenharia, banners de alta resolução e identidade corporativa impecavelmente unificada."</td>
                        <td className="py-4 text-right">
                          <button 
                            onClick={() => handleCopyToClipboard("Grafica rápida inteligente com plotagem engenharia, banners de alta resolução e identidade corporativa impecavelmente unificada.", "c_bl_2")}
                            className="text-[#9EF01A] font-mono text-[10px] hover:underline cursor-pointer"
                          >
                            {copiedId === 'c_bl_2' ? 'Copiado!' : 'Copiar'}
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* VERTICAL 2 COPY */}
              <div className="bg-[#171717] border border-[#2D2D2D] rounded-2xl overflow-hidden shadow-xl">
                <div className="bg-[#1e1e1e] px-6 py-4 border-b border-[#2D2D2D] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-400"></div>
                    <span className="font-mono text-xs font-bold text-zinc-300 uppercase">03. Sistemas Customizados (Software)</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">dinamicsistemas.com.br</span>
                </div>
                
                <div className="p-6 sm:p-8 space-y-6">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-800 text-zinc-500 uppercase font-mono text-[9px]">
                        <th className="pb-3 w-1/4">Tipo de Copy</th>
                        <th className="pb-3">Conteúdo Detalhado</th>
                        <th className="pb-3 text-right">Ação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900">
                      <tr>
                        <td className="py-4 font-mono font-medium text-zinc-400">Positioning Slogan</td>
                        <td className="py-4 text-zinc-300 leading-relaxed pr-4">"Sistemas web sob medida para automatizar processos, escalar vendas e simplificar decisões."</td>
                        <td className="py-4 text-right">
                          <button 
                            onClick={() => handleCopyToClipboard("Sistemas web sob medida para automatizar processos, escalar vendas e simplificar decisões.", "s_sl_1")}
                            className="text-cyan-400 font-mono text-[10px] hover:underline cursor-pointer"
                          >
                            {copiedId === 's_sl_1' ? 'Copiado!' : 'Copiar'}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-4 font-mono font-medium text-zinc-400">Bullet de Vendas 1</td>
                        <td className="py-4 text-zinc-300 leading-relaxed pr-4">"Esqueça planilhas limitadas. Desenvolvemos softwares customizados que operam como o cérebro central da sua engrenagem."</td>
                        <td className="py-4 text-right">
                          <button 
                            onClick={() => handleCopyToClipboard("Esqueça planilhas limitadas. Desenvolvemos softwares customizados que operam como o cérebro central da sua engrenagem.", "s_bl_1")}
                            className="text-cyan-400 font-mono text-[10px] hover:underline cursor-pointer"
                          >
                            {copiedId === 's_bl_1' ? 'Copiado!' : 'Copiar'}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-4 font-mono font-medium text-zinc-400">Bullet de Vendas 2</td>
                        <td className="py-4 text-zinc-300 leading-relaxed pr-4">"Módulos escaláveis de fluxo de caixa, DRE em tempo real, gerência de clínicas ou controle de pátios automotivos integrados."</td>
                        <td className="py-4 text-right">
                          <button 
                            onClick={() => handleCopyToClipboard("Módulos escaláveis de fluxo de caixa, DRE em tempo real, gerência de clínicas ou controle de pátios automotivos integrados.", "s_bl_2")}
                            className="text-cyan-400 font-mono text-[10px] hover:underline cursor-pointer"
                          >
                            {copiedId === 's_bl_2' ? 'Copiado!' : 'Copiar'}
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* VERTICAL 3 COPY */}
              <div className="bg-[#171717] border border-[#2D2D2D] rounded-2xl overflow-hidden shadow-xl">
                <div className="bg-[#1e1e1e] px-6 py-4 border-b border-[#2D2D2D] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                    <span className="font-mono text-xs font-bold text-zinc-300 uppercase">04. Infraestrutura & Segurança (Conect)</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">dinamicconect.com.br</span>
                </div>
                
                <div className="p-6 sm:p-8 space-y-6">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-800 text-zinc-500 uppercase font-mono text-[9px]">
                        <th className="pb-3 w-1/4">Tipo de Copy</th>
                        <th className="pb-3">Conteúdo Detalhado</th>
                        <th className="pb-3 text-right">Ação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900">
                      <tr>
                        <td className="py-4 font-mono font-medium text-zinc-400">Positioning Slogan</td>
                        <td className="py-4 text-zinc-300 leading-relaxed pr-4">"Ambientes corporativos monitorados de alta complexidade com disponibilidade contínua."</td>
                        <td className="py-4 text-right">
                          <button 
                            onClick={() => handleCopyToClipboard("Ambientes corporativos monitorados de alta complexidade com disponibilidade contínua.", "i_sl_1")}
                            className="text-emerald-400 font-mono text-[10px] hover:underline cursor-pointer"
                          >
                            {copiedId === 'i_sl_1' ? 'Copiado!' : 'Copiar'}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-4 font-mono font-medium text-zinc-400">Bullet de Vendas 1</td>
                        <td className="py-4 text-zinc-300 leading-relaxed pr-4">"Blindagem cibernética estrutural, balanceamento de links de internet e redundância ativa de backups na nuvem."</td>
                        <td className="py-4 text-right">
                          <button 
                            onClick={() => handleCopyToClipboard("Blindagem cibernética estrutural, balanceamento de links de internet e redundância activa de backups na nuvem.", "i_bl_1")}
                            className="text-emerald-400 font-mono text-[10px] hover:underline cursor-pointer"
                          >
                            {copiedId === 'i_bl_1' ? 'Copiado!' : 'Copiar'}
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-4 font-mono font-medium text-zinc-400">Bullet de Vendas 2</td>
                        <td className="py-4 text-zinc-300 leading-relaxed pr-4">"Firewalls robustos de próxima geração e WiFi Mesh corporativo cobrindo grandes espaços sem perda de sinal."</td>
                        <td className="py-4 text-right">
                          <button 
                            onClick={() => handleCopyToClipboard("Firewalls robustos de próxima geração e WiFi Mesh corporativo cobrindo grandes espaços sem perda de sinal.", "i_bl_2")}
                            className="text-emerald-400 font-mono text-[10px] hover:underline cursor-pointer"
                          >
                            {copiedId === 'i_bl_2' ? 'Copiado!' : 'Copiar'}
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ======================================= */}
        {/* TAB 3: PROMPTS DE IMAGEM PARA IA        */}
        {/* ======================================= */}
        {activeTab === 'prompts' && (
          <div className="max-w-6xl mx-auto px-4 py-12">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-zinc-800 pb-6 mb-8 gap-4">
              <div>
                <span className="font-mono text-xs text-[#9EF01A] uppercase tracking-wider">Entregável Profissional 02</span>
                <h2 className="text-2xl sm:text-3xl font-display font-medium text-white mt-1">Biblioteca Core de Prompts para IA</h2>
                <p className="text-zinc-500 text-xs mt-1">Diretrizes prontas de geração visual artística calibradas para Midjourney v6 e DALL-E 3.</p>
              </div>
              <span className="text-[10px] font-mono bg-[#1C1C1C] px-3 py-1.5 rounded text-gray-400 border border-zinc-800">CATEGORIA: IMAGENS CORPORATIVAS</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PROMPTS_DATA.map(prompt => {
                const accentColor = prompt.verticalId === 'creative' ? 'text-[#9EF01A]' : 
                                    prompt.verticalId === 'systems' ? 'text-cyan-400' : 'text-emerald-400';
                const accentBg = prompt.verticalId === 'creative' ? 'bg-[#9EF01A]/10 border-[#9EF01A]/15' : 
                                  prompt.verticalId === 'systems' ? 'bg-cyan-400/10 border-cyan-400/15' : 'bg-emerald-400/10 border-emerald-400/15';

                return (
                  <div key={prompt.id} className="bg-[#171717] border border-[#2D2D2D] rounded-2xl overflow-hidden flex flex-col justify-between shadow-xl">
                    <div className="p-6 space-y-4">
                      
                      {/* Technical tag */}
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className={`px-2 py-0.5 rounded border uppercase ${accentBg} ${accentColor}`}>{prompt.verticalId}</span>
                        <span className="text-zinc-500">ID: {prompt.id}</span>
                      </div>

                      <h3 className="text-base font-semibold text-white font-display border-b border-zinc-800 pb-2">
                        {prompt.title}
                      </h3>

                      {/* Midjourney block */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 uppercase">
                          <span>Midjourney prompt (v6)</span>
                          <button 
                            onClick={() => handleCopyToClipboard(prompt.midjourneyPrompt, `${prompt.id}_mj`)}
                            className="text-zinc-400 hover:text-white flex items-center gap-1 cursor-pointer"
                          >
                            <Copy size={9} /> {copiedId === `${prompt.id}_mj` ? 'Copiado' : 'Copiar'}
                          </button>
                        </div>
                        <div className="bg-[#121212] p-3 rounded-lg border border-zinc-900 font-mono text-[10px] text-zinc-400 select-all max-h-[120px] overflow-y-auto leading-relaxed">
                          {prompt.midjourneyPrompt}
                        </div>
                      </div>

                      {/* DALL-E 3 block */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 uppercase">
                          <span>DALL-E 3 Prompt</span>
                          <button 
                            onClick={() => handleCopyToClipboard(prompt.dallePrompt, `${prompt.id}_dl`)}
                            className="text-zinc-400 hover:text-white flex items-center gap-1 cursor-pointer"
                          >
                            <Copy size={9} /> {copiedId === `${prompt.id}_dl` ? 'Copiado' : 'Copiar'}
                          </button>
                        </div>
                        <div className="bg-[#121212] p-3 rounded-lg border border-zinc-900 font-mono text-[10px] text-zinc-400 select-all max-h-[120px] overflow-y-auto leading-relaxed">
                          {prompt.dallePrompt}
                        </div>
                      </div>

                    </div>

                    {/* Footer guide mockup description */}
                    <div className="p-4 bg-zinc-950/40 border-t border-[#262626] text-[10px] text-zinc-500 font-light leading-relaxed">
                      <strong>Recomendações Estéticas:</strong> Usar iluminação cinematográfica suave e focar em superfícies de chumbo mate e LEDs verde lima apagados para ressaltar a solidez tecnológica.
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 bg-[#181818] border border-[#2D2D2D] rounded-xl p-6 text-xs text-zinc-400 space-y-2 max-w-2xl">
              <h5 className="font-mono text-white text-[10px] uppercase tracking-wider">Como utilizar os prompts:</h5>
              <p className="font-light">
                1. <strong>No Midjourney:</strong> Digite o comando `/imagine prompt` seguido pelo texto copiado. As flags de aspect ratio `--ar 16:9` já vêm calibradas para templates widescreen de websites.
              </p>
              <p className="font-light">
                2. <strong>No ChatGPT Plus ou Copilot (DALL-E 3):</strong> Cole a instrução completa no chat principal, pois ela contém tags semânticas descritivas que obrigam o motor a respeitar a paleta cinza chumbo e verde lima.
              </p>
            </div>

          </div>
        )}

      </main>

      {/* UNIFIED INSTITUTIONAL FOOTER */}
      <footer className="bg-[#0D0D0D] border-t border-[#222222] pt-16 pb-8 px-4 mt-16 relative z-10 font-sans text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-zinc-900 pb-12 mb-8">
          
          {/* Col 1: Identification & SVG */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-1 select-none">
              <svg width="180" height="24" viewBox="0 0 450 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="filter drop-shadow-[0_0_8px_rgba(158,240,26,0.2)]">
                <path d="M 10 10 L 45 10 A 20 20 0 0 1 65 30 A 20 20 0 0 1 45 50 L 10 50 Z M 24 20 L 41 20 A 10 10 0 0 1 51 30 A 10 10 0 0 1 41 40 L 24 40 Z" fill="#9EF01A" />
                <rect x="80" y="10" width="14" height="40" fill="#9EF01A" />
                <path d="M 110 50 L 110 10 L 123 10 L 144 38 L 144 10 L 158 10 L 158 50 L 145 50 L 124 22 L 124 50 Z" fill="#9EF01A" />
                <path d="M 183 10 L 198 50 L 184 50 L 175 25 L 166 50 L 152 50 Z" fill="#9EF01A" />
                <path d="M 210 50 L 210 10 L 224 10 L 234 29 L 244 10 L 258 10 L 258 50 L 246 50 L 246 26 L 238 42 L 230 42 L 222 26 L 222 50 Z" fill="#9EF01A" />
                <rect x="272" y="10" width="14" height="40" fill="#9EF01A" />
                <path d="M 334 10 L 305 10 A 18 18 0 0 0 287 28 L 287 32 A 18 18 0 0 0 305 50 L 334 50 L 334 38 L 305 38 A 8 8 0 0 1 297 30 L 297 30 A 8 8 0 0 1 305 22 L 334 22 Z" fill="#9EF01A" />
              </svg>
            </div>
            
            <p className="text-zinc-500 pr-8 font-light leading-relaxed">
              O ecossistema oficial do Grupo Dinamic. Unindo design de audiência, softwares robustos e segurança de rede para empresas de alto impacto.
            </p>
            
            <div className="text-[10px] font-mono text-zinc-600 block pt-1.5">
              CORS SECURITY STACK CONNECTED
            </div>
          </div>

          {/* Col 2: Institutional */}
          <div className="md:col-span-3 space-y-3 font-mono">
            <h5 className="text-zinc-400 text-[10px] uppercase tracking-widest font-bold">Portais Vinculados</h5>
            <ul className="space-y-2 text-zinc-500">
              <li>
                <a href="https://dinamicsolucoescriativas.com.br" onClick={(e) => { e.preventDefault(); alert('Hub virtual de Soluções Criativas.'); }} className="hover:text-[#9EF01A] transition flex items-center gap-1">
                  Soluções Criativas <ExternalLink size={10} />
                </a>
              </li>
              <li>
                <a href="https://dinamicsistemas.com.br" onClick={(e) => { e.preventDefault(); alert('Hub virtual de Softwares de Gestão.'); }} className="hover:text-cyan-400 transition flex items-center gap-1">
                  Sistemas custom <ExternalLink size={10} />
                </a>
              </li>
              <li>
                <a href="https://dinamicconect.com.br" onClick={(e) => { e.preventDefault(); alert('Hub virtual de Segurança e Infra.'); }} className="hover:text-emerald-400 transition flex items-center gap-1">
                  Dinamic Conect <ExternalLink size={10} />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Contato */}
          <div className="md:col-span-4 space-y-3 font-mono">
            <h5 className="text-zinc-400 text-[10px] uppercase tracking-widest font-bold">Unidade Administrativa</h5>
            <p className="text-zinc-500 leading-relaxed font-light">
              WhatsApp Central: <strong className="text-zinc-300">(31) 98590-2568</strong><br />
              Atendimento: Belo Horizonte, MG — Brasil<br />
              Regime Operacional: Plantão de Ativos TI 24/7
            </p>
            <div className="pt-2 text-[10px] text-zinc-600">
              © {new Date().getFullYear()} Grupo Dinamic. Todos os direitos reservados.
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-zinc-600 gap-4">
          <span>COMPLIANCE REGULATÓRIO & GERAL BRASILLIAN LGPD LAW</span>
          <span className="text-right">DESENVOLVIDO DE FORMA ENXUTA E ROBUSTA DE ARQUITETURA UX/UI SÊNIOR</span>
        </div>
      </footer>

    </div>
  );
}
