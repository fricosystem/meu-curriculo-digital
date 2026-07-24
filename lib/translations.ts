export type Language = 'pt' | 'en'

export type ExperienceItem = {
  role: string
  company: string
  location: string
  period: string
  current?: boolean
  tasks: string[]
}

export type SkillItem = {
  name: string
  level: number
}

export type StatItem = {
  value: string
  label: string
}

export type Dictionary = {
  nav: {
    home: string
    about: string
    skills: string
    experience: string
    education: string
    contact: string
    hireMe: string
  }
  hero: {
    badge: string
    greeting: string
    name: string
    title: string
    subtitle: string
    contactBtn: string
    downloadBtn: string
    infoTitle: string
    labels: {
      age: string
      location: string
      license: string
      nationality: string
    }
    values: {
      age: string
      location: string
      license: string
      nationality: string
    }
  }
  about: {
    tag: string
    heading: string
    objective: string
    learnMore: string
    stats: StatItem[]
  }
  skills: {
    tag: string
    heading: string
    subheading: string
    items: SkillItem[]
  }
  experience: {
    tag: string
    heading: string
    subheading: string
    currentBadge: string
    tasksLabel: string
    items: ExperienceItem[]
  }
  education: {
    tag: string
    heading: string
    course: string
    degree: string
    institution: string
    period: string
    status: string
  }
  contact: {
    tag: string
    heading: string
    subheading: string
    emailLabel: string
    phoneLabel: string
    addressLabel: string
    followMe: string
    getInTouch: string
  }
  footer: {
    rights: string
    madeWith: string
  }
}

const pt: Dictionary = {
  nav: {
    home: 'Início',
    about: 'Sobre',
    skills: 'Competências',
    experience: 'Experiência',
    education: 'Formação',
    contact: 'Contato',
    hireMe: 'Contrate-me',
  },
  hero: {
    badge: 'DISPONÍVEL PARA CONTRATAÇÃO',
    greeting: 'Olá, eu sou',
    name: 'Bruno Moreira de Assis',
    title: 'Operações, Logística & Controle de Acesso.',
    subtitle:
      'Profissional com experiência em controle de acesso, logística de estoque e processos administrativos, buscando integrar a parte operacional com a tecnologia. Curioso, aprendiz rápido e com visão sistêmica.',
    contactBtn: 'Entre em Contato',
    downloadBtn: 'Baixar Currículo',
    infoTitle: 'perfil.txt',
    labels: {
      age: 'idade',
      location: 'local',
      license: 'cnh',
      nationality: 'nacionalidade',
    },
    values: {
      age: '27 anos',
      location: 'Goiânia - GO',
      license: 'A e B',
      nationality: 'Brasileiro',
    },
  },
  about: {
    tag: 'SOBRE MIM',
    heading: 'Comprometido em unir operação e tecnologia',
    objective:
      'Ao longo da minha trajetória atuei em portaria, almoxarifado, faturamento e produção, sempre com foco em organização, atendimento e responsabilidade. Atualmente curso Engenharia de Software para unir minha bagagem operacional a soluções tecnológicas.',
    learnMore: 'Ver Experiência',
    stats: [
      { value: '7+', label: 'Anos de Experiência' },
      { value: '6', label: 'Empresas Atendidas' },
      { value: '4', label: 'Áreas de Atuação' },
      { value: '100%', label: 'Comprometimento' },
    ],
  },
  skills: {
    tag: 'COMPETÊNCIAS',
    heading: 'Qualificações e Habilidades',
    subheading: 'Competências desenvolvidas ao longo da carreira',
    items: [
      { name: 'Comunicação', level: 90 },
      { name: 'Trabalho em Equipe', level: 95 },
      { name: 'Atendimento ao Público', level: 90 },
      { name: 'Organização', level: 92 },
      { name: 'Atenção às Atividades', level: 88 },
      { name: 'Controle de Acesso', level: 90 },
      { name: 'Logística de Estoque', level: 85 },
      { name: 'Sistema SAP', level: 80 },
    ],
  },
  experience: {
    tag: 'TRAJETÓRIA',
    heading: 'Experiência Profissional',
    subheading: 'Empresas e cargos que marcaram minha carreira',
    currentBadge: 'Atual',
    tasksLabel: 'Atividades',
    items: [
      {
        role: 'Porteiro / Vigia',
        company: 'Grupo Moura Terceirizações',
        location: 'Goiânia / GO',
        period: '2024 – Atual',
        current: true,
        tasks: [
          'Controle de acesso de pessoas e veículos',
          'Recebimento e entrega de encomendas',
          'Rondas internas de segurança',
        ],
      },
      {
        role: 'Estoquista II — Almoxarifado de Manutenção',
        company: 'Fricó Alimentos',
        location: 'Trindade / GO',
        period: '2025 – 2026',
        tasks: [
          'Controle e organização do almoxarifado de manutenção',
          'Gestão de entrada e saída de materiais',
        ],
      },
      {
        role: 'Porteiro',
        company: 'Global Agro Tech Sat LTDA',
        location: 'Goiânia / GO',
        period: '2024',
        tasks: [
          'Controle de acesso',
          'Monitoramento de câmeras de segurança',
        ],
      },
      {
        role: 'Assistente Administrativo',
        company: 'Pif Paf Alimentos',
        location: 'Paraúna / GO',
        period: '2022 – 2023',
        tasks: [
          'Faturamento e transferência entre unidades',
          'Recebimento e conferência de compras',
          'Entrega de materiais e controle de estoque via sistema SAP',
        ],
      },
      {
        role: 'Operador de Abate de Bovinos',
        company: 'Plena Alimentos',
        location: 'Porangatu / GO',
        period: '2021 – 2022',
        tasks: ['Retalho e preparo de carnes'],
      },
      {
        role: 'Auxiliar de Produção',
        company: 'Pif Paf Alimentos',
        location: 'Paraúna / GO',
        period: '2018 – 2020',
        tasks: [
          'Recepção, classificação e incubação (sala de ovos)',
          'Acompanhamento do processo de nascimento',
        ],
      },
    ],
  },
  education: {
    tag: 'FORMAÇÃO',
    heading: 'Formação Acadêmica',
    course: 'Engenharia de Software',
    degree: 'Bacharelado',
    institution: 'Faculdade Anhanguera – Nolte',
    period: '2026 – 2030',
    status: 'Cursando',
  },
  contact: {
    tag: 'VAMOS CONVERSAR',
    heading: 'Vamos trabalhar juntos?',
    subheading:
      'Estou aberto a novas oportunidades. Entre em contato pelos canais abaixo.',
    emailLabel: 'E-mail',
    phoneLabel: 'Celular',
    addressLabel: 'Endereço',
    followMe: 'CONTATO DIRETO',
    getInTouch: 'Enviar E-mail',
  },
  footer: {
    rights: 'Todos os direitos reservados.',
    madeWith: 'Feito com dedicação por Bruno Moreira de Assis',
  },
}

const en: Dictionary = {
  nav: {
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    education: 'Education',
    contact: 'Contact',
    hireMe: 'Hire Me',
  },
  hero: {
    badge: 'AVAILABLE FOR HIRE',
    greeting: "Hi, I'm",
    name: 'Bruno Moreira de Assis',
    title: 'Operations, Logistics & Access Control.',
    subtitle:
      'Professional with experience in access control, inventory logistics and administrative processes, aiming to bridge operations with technology. Curious, fast learner, with a systemic mindset.',
    contactBtn: 'Get In Touch',
    downloadBtn: 'Download CV',
    infoTitle: 'profile.txt',
    labels: {
      age: 'age',
      location: 'location',
      license: 'license',
      nationality: 'nationality',
    },
    values: {
      age: '27 years',
      location: 'Goiânia - Brazil',
      license: 'A & B',
      nationality: 'Brazilian',
    },
  },
  about: {
    tag: 'ABOUT ME',
    heading: 'Committed to uniting operations and technology',
    objective:
      'Throughout my career I have worked in security/reception, warehousing, invoicing and production, always focused on organization, service and responsibility. I am currently studying Software Engineering to combine my operational background with technology solutions.',
    learnMore: 'View Experience',
    stats: [
      { value: '7+', label: 'Years of Experience' },
      { value: '6', label: 'Companies Served' },
      { value: '4', label: 'Fields of Work' },
      { value: '100%', label: 'Commitment' },
    ],
  },
  skills: {
    tag: 'SKILLS',
    heading: 'Qualifications & Skills',
    subheading: 'Competencies developed throughout my career',
    items: [
      { name: 'Communication', level: 90 },
      { name: 'Teamwork', level: 95 },
      { name: 'Customer Service', level: 90 },
      { name: 'Organization', level: 92 },
      { name: 'Attention to Detail', level: 88 },
      { name: 'Access Control', level: 90 },
      { name: 'Inventory Logistics', level: 85 },
      { name: 'SAP System', level: 80 },
    ],
  },
  experience: {
    tag: 'JOURNEY',
    heading: 'Professional Experience',
    subheading: 'Companies and roles that shaped my career',
    currentBadge: 'Current',
    tasksLabel: 'Responsibilities',
    items: [
      {
        role: 'Security Guard / Concierge',
        company: 'Grupo Moura Terceirizações',
        location: 'Goiânia / Brazil',
        period: '2024 – Present',
        current: true,
        tasks: [
          'Access control for people and vehicles',
          'Receiving and delivering parcels',
          'Internal security patrols',
        ],
      },
      {
        role: 'Stock Clerk II — Maintenance Warehouse',
        company: 'Fricó Alimentos',
        location: 'Trindade / Brazil',
        period: '2025 – 2026',
        tasks: [
          'Control and organization of the maintenance warehouse',
          'Management of material inflow and outflow',
        ],
      },
      {
        role: 'Security Guard',
        company: 'Global Agro Tech Sat LTDA',
        location: 'Goiânia / Brazil',
        period: '2024',
        tasks: ['Access control', 'Security camera monitoring'],
      },
      {
        role: 'Administrative Assistant',
        company: 'Pif Paf Alimentos',
        location: 'Paraúna / Brazil',
        period: '2022 – 2023',
        tasks: [
          'Invoicing and inter-unit transfers',
          'Receiving and checking purchases',
          'Material delivery and inventory control via SAP system',
        ],
      },
      {
        role: 'Beef Processing Operator',
        company: 'Plena Alimentos',
        location: 'Porangatu / Brazil',
        period: '2021 – 2022',
        tasks: ['Meat cutting and preparation'],
      },
      {
        role: 'Production Assistant',
        company: 'Pif Paf Alimentos',
        location: 'Paraúna / Brazil',
        period: '2018 – 2020',
        tasks: [
          'Reception, classification and incubation (egg room)',
          'Monitoring of the hatching process',
        ],
      },
    ],
  },
  education: {
    tag: 'EDUCATION',
    heading: 'Academic Background',
    course: 'Software Engineering',
    degree: "Bachelor's Degree",
    institution: 'Faculdade Anhanguera – Nolte',
    period: '2026 – 2030',
    status: 'In Progress',
  },
  contact: {
    tag: "LET'S TALK",
    heading: 'Shall we work together?',
    subheading:
      'I am open to new opportunities. Reach out through the channels below.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    addressLabel: 'Address',
    followMe: 'DIRECT CONTACT',
    getInTouch: 'Send Email',
  },
  footer: {
    rights: 'All rights reserved.',
    madeWith: 'Made with dedication by Bruno Moreira de Assis',
  },
}

export const translations: Record<Language, Dictionary> = { pt, en }

export const contactInfo = {
  email: 'bruno.bm3051@gmail.com',
  phone: '(62) 99304-6419',
  phoneHref: '+5562993046419',
  address: 'Rua CP41, Qd. 43 Lt. 11 — Conjunto Primavera, Goiânia - GO, 74477-212',
}
