/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { VerticalType, VerticalBrand, PromptAsset } from './types.ts';

export const BRANDS_DATA: Record<VerticalType, VerticalBrand> = {
  [VerticalType.CREATIVE]: {
    id: VerticalType.CREATIVE,
    name: 'Dinamic Soluções Criativas',
    domain: 'dinamicsolucoescriativas.com.br',
    tagline: 'Comunicação integrada e expressão visual de alto padrão',
    description: 'Transformamos ideias em presença visual tangível através de design estratégico e acabamento industrial premium.',
    whatsapp: '5531985902568', // (31) 98590-2568
    colorClass: 'from-lime-400 to-emerald-500',
    accentHex: '#9EF01A',
    iconName: 'Palette',
    bulletPoints: [
      'Identidade Visual: Criação e vetorização de logotipos e paletas institucionais.',
      'Gráfica Rápida Avançada: Folders, banners, cartazes de alta gramatura e panfletos de alta resolução.',
      'Plotagem Cirúrgica: Impressões técnicas de projetos de engenharia, arquitetura e CAD.',
      'Comunicação Visual: Banners gigantes, sinalização interna, fachadas e envelopamento profissional.',
      'Papelaria Corporativa: Cartões de visita estruturados, papel timbrado, envelopes e crachás de segurança.'
    ],
    services: [
      { id: 'creative_branding', name: 'Identidade Visual & Logo', description: 'Manual de marca completo com vetorização, tipografia e diretrizes de aplicação.', estimatedDays: '7-12 dias' },
      { id: 'creative_fast_print', name: 'Gráfica Rápida Premium', description: 'Cartões de visita, panfletos, folders e impressos corporativos em papéis especiais.', estimatedDays: '1-3 dias' },
      { id: 'creative_plotter', name: 'Plotagem de Projetos (CAD)', description: 'Impressão técnica em grandes formatos no tamanho exato para engenharia e arquitetura.', estimatedDays: '24 horas' },
      { id: 'creative_banners', name: 'Banners e Sinalização', description: 'Lonas de alta durabilidade, placas, tótens informativos e adesivos sob medida.', estimatedDays: '2-4 dias' }
    ]
  },
  [VerticalType.SYSTEMS]: {
    id: VerticalType.SYSTEMS,
    name: 'Dinamic Sistemas',
    domain: 'dinamicsistemas.com.br',
    tagline: 'Sistemas web e softwares de gestão sob medida para alto desempenho',
    description: 'Deixe planilhas instáveis no passado. Desenvolvemos softwares customizados que orquestram toda a sua lógica de negócios.',
    whatsapp: '5531985902568',
    colorClass: 'from-cyan-400 to-blue-500',
    accentHex: '#00F2FE',
    iconName: 'Cpu',
    bulletPoints: [
      'Hub Financeiro Completo: Conciliação eletrônica, relatórios DRE automatizados e controle de ativos.',
      'Fluxo de Caixa em Tempo Real: Previsões de liquidez inteligíveis e dashboards rápidos de lucratividade.',
      'Gestão de Suprimentos (Compras Web): Workflow de cotações automáticas, aprovações e recebimento físico.',
      'Soluções Verticais Especializadas: Gerenciamento de frotas/veículos, prontuários para clínicas e agendadores.',
      'E-commerces B2B/B2C: Lojas virtuais seguras pensadas para altos volumes de transação e APIs de frete.'
    ],
    services: [
      { id: 'systems_financial', name: 'Sistemas Financeiros & DRE', description: 'Gestão completa de fluxo de caixa, centro de custos, emissão fiscal e faturamento automáticos.', estimatedDays: '20-45 dias' },
      { id: 'systems_custom_erp', name: 'ERP Corporativo Customizado', description: 'Módulos integrados específicos para compras, estoque, vendas e controle operacional.', estimatedDays: '30-60 dias' },
      { id: 'systems_clinical_logistics', name: 'Plataformas Clínicas e Logística', description: 'Controles médicos e agendamentos ou ferramentas para gestão de pátio e rastreamento físico.', estimatedDays: '25-50 dias' },
      { id: 'systems_ecommerce', name: 'Portal E-commerce Customizado', description: 'Soluções de venda eletrônica conectadas a meios de pagamento, ERPs e transportadoras.', estimatedDays: '15-35 dias' }
    ]
  },
  [VerticalType.CONNECT]: {
    id: VerticalType.CONNECT,
    name: 'Dinamic Conect',
    domain: 'dinamicconect.com.br',
    tagline: 'Infraestrutura de redes inteligente e blindagem cibernética corporativa',
    description: 'Monitoramento contínuo em ambientes de alta complexidade. Protegemos sua operação para sua equipe produzir sem interrupções.',
    whatsapp: '5531985902568',
    colorClass: 'from-emerald-400 to-teal-500',
    accentHex: '#00E676',
    iconName: 'ShieldCheck',
    bulletPoints: [
      'Cibersegurança Ativa: Firewalls de próxima geração, detecção de intrusos e barreiras contra ransomwares.',
      'Redes de Alta Disponibilidade: Instalação e tuneing de Wi-Fi Mesh corporativo para grandes ambientes e sedes.',
      'Segurança de Link: Roteadores profissionais com failover automático e balanceamento de conexões WAN.',
      'Virtualização & Backup Criptografado: Criação de servidores redundantes em cloud ou local com backup agendado.',
      'Conexões Privadas (VPNs): Criptografia de ponta a ponta para home-office integrado e comunicação filial-matriz.'
    ],
    services: [
      { id: 'connect_cybersecurity', name: 'Cibersegurança & Firewall', description: 'Auditoria de vulnerabilidades, implantação de firewalls robustos e monitoramento ativo anti-invasão.', estimatedDays: '5-15 dias' },
      { id: 'connect_wifi_mesh', name: 'Wi-Fi Mesh Corporativo', description: 'Cabeamento de rede estruturado, instalação profissional de access points e redes estáveis para convidados.', estimatedDays: '3-10 dias' },
      { id: 'connect_virtual_backup', name: 'Backup em Nuvem & Virtualização', description: 'Políticas automáticas de replicação de dados e setup de máquinas virtuais de alta tolerância a falhas.', estimatedDays: '4-12 dias' },
      { id: 'connect_vpn_remoto', name: 'Túnel VPN Redundante', description: 'Canais criptografados dedicados para acesso remoto a sistemas corporativos de forma totalmente protegida.', estimatedDays: '2-5 dias' }
    ]
  }
};

export const MOOD_DIFFERENTIALS = [
  {
    title: 'Sinergia 360° do Ecossistema',
    description: 'No Grupo Dinamic, uma vertical acelera a outra. A equipe que desenha sua identidade (Soluções Criativas) integra-se nativamente com os desenvolvedores que criam seus sistemas (Sistemas), enquanto nossos engenheiros de nuvem blindam as informações contra vazamentos (Conect). Uma engenharia corporativa perfeita.',
    icon: 'Network'
  },
  {
    title: 'Foco em Performance Executiva',
    description: 'Nenhum dos nossos projetos utiliza códigos amadores ou processos lentos. Nosso design é calibrado para influenciar compras, nossos sistemas são desenvolvidos em frameworks modernos de altíssima velocidade e nossa rede é dimensionada com redundâncias físicas de links e alimentação.',
    icon: 'Zap'
  },
  {
    title: 'Maturidade Tecnológica Premium',
    description: 'Oferecemos mais do que serviços soltos: estruturamos a governança corporativa da sua tecnologia. Fornecemos suporte ativo contínuo, monitoramento preventivo automatizado e relatórios gerenciais transparentes para que sua liderança foque unicamente em crescer.',
    icon: 'Target'
  }
];

export const PROMPTS_DATA: PromptAsset[] = [
  {
    id: 'p_creative',
    verticalId: VerticalType.CREATIVE,
    title: 'Estúdio de Design e Soluções Criativas',
    midjourneyPrompt: '/imagine prompt: Clean minimalist modern creative graphic design studio, branding prints, beautiful premium business cards, luxury neon lime accented banner stands, high-end design workspace, architectural blueprints and plots on table, cinematic lighting, ultra-realistic, shot on 85mm lens, 8k resolution, photorealistic corporate --ar 16:9 --style raw',
    dallePrompt: 'A modern graphic design workshop specializing in corporate identity. On a sleek concrete desk lay beautifully printed business cards, embossed charcoal stationary, and architectural blueprints with neon lime highlights. In the background, a high-tech plotter machine and design software on widescreen displays are visible. Minimalist aesthetic, luxury office, cinematographic atmosphere with soft shadows, highly detailed.'
  },
  {
    id: 'p_systems',
    verticalId: VerticalType.SYSTEMS,
    title: 'Softwares Customizados e ERPs Financeiros',
    midjourneyPrompt: '/imagine prompt: High-end software engineer dashboard, clean modern dark user UI showing financial cash flow charts, interactive real-time DRE analytics, sophisticated e-commerce administrative panel, neon green and charcoal color scheme, corporate technology, soft focus background, futuristic flat UI mockup, premium look, volumetric light --ar 16:9 --v 6.0',
    dallePrompt: 'A futuristic, professional software dashboard displayed on a high-resolution, borderless screen. The interface is styled in deep charcoal gray and vibrant lime-green, containing elegant data visualization charts, interactive financial cash flow, DRE tables, and warehouse logistics. The background is a sophisticated tech company office, modern and clean, with a shadow depth of field.'
  },
  {
    id: 'p_conect',
    verticalId: VerticalType.CONNECT,
    title: 'Infraestrutura de Rede e Segurança Cibernética',
    midjourneyPrompt: '/imagine prompt: Enterprise server room, matrix of modern data servers, blinking lime green cyber led lights, hyper-secure network switches, high-tech network engineering, corporate network firewall hardware rack, cybernetic security, ultra-modern tech center, dramatic technical volumetric lighting, 8k --ar 16:9 --style raw',
    dallePrompt: 'A state-of-the-art enterprise server room displaying rows of secure network cabinets. The servers feature sleek designs with glowing green LED status indicators, network cables neatly organized, and modern server rack hardware. Volumetric cool-toned clean corporate lighting creates an atmosphere of safety, extreme high speed, cybersecurity, and absolute digital resilience.'
  }
];
