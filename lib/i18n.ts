import type { Lang } from './content/schema.ts'

export type { Lang }
export const DEFAULT_LANG: Lang = 'pt'

/** Portuguese lives at the root; English under /en. `path` always starts and ends with "/". */
export const href = (lang: Lang, path: string) => (lang === 'pt' ? path : `/en${path === '/' ? '/' : path}`)

export const htmlLang = (lang: Lang) => (lang === 'pt' ? 'pt-BR' : 'en')

type Dict = {
  skip: string
  nav: { work: string; experience: string; studio: string; cv: string; label: string }
  theme: string
  langLabel: string
  footer: { rights: string }
  home: { featured: string; allWork: string; experience: string; fullExperience: string; studio: string; studioCta: string }
  types: { dev: string; game: string; design: string; tool: string }
  work: { title: string; description: string; all: string; empty: string }
  project: { back: string; year: string; type: string; stack: string; client: string; links: string; untranslated: string; viewer: { zoom: string; close: string; previous: string; next: string } }
  experience: {
    title: string
    description: string
    education: string
    certifications: string
    languages: string
    skills: string
    also: string
    inProgress: string
    kind: { 'full-time': string; freelance: string; 'own-business': string }
  }
  studio: { description: string; services: string; clients: string; work: string; contact: string; instagram: string }
  cv: {
    title: string
    description: string
    intro: string
    open: string
    print: string
    summary: string
    experience: string
    projects: string
    skills: string
    education: string
    certifications: string
    languages: string
    back: string
    printHint: string
  }
}

export const dict: Record<Lang, Dict> = {
  pt: {
    skip: 'Pular para o conteúdo',
    nav: { work: 'Trabalhos', experience: 'Experiência', studio: 'Studio Seven', cv: 'Currículo', label: 'Principal' },
    theme: 'Alternar tema claro/escuro',
    langLabel: 'Idioma',
    footer: { rights: 'Todos os direitos reservados.' },
    home: {
      featured: 'Trabalhos selecionados',
      allWork: 'Ver todos os trabalhos',
      experience: 'Experiência',
      fullExperience: 'Ver experiência completa',
      studio: 'Studio Seven',
      studioCta: 'Conhecer o estúdio',
    },
    types: { dev: 'Desenvolvimento', game: 'Jogos', design: 'Identidade visual', tool: 'Ferramenta' },
    work: {
      title: 'Trabalhos',
      description: 'Projetos de desenvolvimento, jogos, design e ferramentas.',
      all: 'Todos',
      empty: 'Nenhum projeto nesta categoria ainda.',
    },
    project: {
      back: 'Todos os trabalhos',
      year: 'Ano',
      type: 'Tipo',
      stack: 'Stack',
      client: 'Cliente',
      links: 'Links',
      untranslated: 'Este texto ainda não foi traduzido para português.',
      viewer: { zoom: 'Ampliar imagem', close: 'Fechar', previous: 'Imagem anterior', next: 'Próxima imagem' },
    },
    experience: {
      title: 'Experiência',
      description: 'Experiência profissional, formação e competências de Pedro Lucas.',
      education: 'Formação',
      certifications: 'Certificados',
      languages: 'Idiomas',
      skills: 'Competências',
      also: 'Também uso',
      inProgress: 'em andamento',
      kind: { 'full-time': 'Tempo integral', freelance: 'Freelance', 'own-business': 'Negócio próprio' },
    },
    studio: {
      description: 'Studio Seven, o estúdio de design de Pedro Lucas e Letycia: identidade visual, papelaria e redes sociais.',
      services: 'O que faço',
      clients: 'Marcas atendidas',
      work: 'Trabalhos',
      contact: 'Contato',
      instagram: 'Instagram do estúdio',
    },
    cv: {
      title: 'Currículo',
      description: 'Currículo de Pedro Lucas em versões para desenvolvimento e design.',
      intro: 'Escolha a versão. Cada uma seleciona as experiências e os projetos mais relevantes para a área.',
      open: 'Abrir',
      print: 'Imprimir / salvar como PDF',
      summary: 'Resumo',
      experience: 'Experiência',
      projects: 'Projetos selecionados',
      skills: 'Competências',
      education: 'Formação',
      certifications: 'Certificados',
      languages: 'Idiomas',
      back: 'Currículo',
      printHint: 'Dica: na janela de impressão, escolha "Salvar como PDF" e desative cabeçalhos e rodapés.',
    },
  },
  en: {
    skip: 'Skip to content',
    nav: { work: 'Work', experience: 'Experience', studio: 'Studio Seven', cv: 'Resume', label: 'Main' },
    theme: 'Toggle light/dark theme',
    langLabel: 'Language',
    footer: { rights: 'All rights reserved.' },
    home: {
      featured: 'Selected work',
      allWork: 'View all work',
      experience: 'Experience',
      fullExperience: 'View full experience',
      studio: 'Studio Seven',
      studioCta: 'About the studio',
    },
    types: { dev: 'Development', game: 'Games', design: 'Visual identity', tool: 'Tool' },
    work: {
      title: 'Work',
      description: 'Development, game, design and tool projects.',
      all: 'All',
      empty: 'No projects in this category yet.',
    },
    project: {
      back: 'All work',
      year: 'Year',
      type: 'Type',
      stack: 'Stack',
      client: 'Client',
      links: 'Links',
      untranslated: 'This text has not been translated to English yet.',
      viewer: { zoom: 'Enlarge image', close: 'Close', previous: 'Previous image', next: 'Next image' },
    },
    experience: {
      title: 'Experience',
      description: 'Professional experience, education and skills of Pedro Lucas.',
      education: 'Education',
      certifications: 'Certifications',
      languages: 'Languages',
      skills: 'Skills',
      also: 'Also using',
      inProgress: 'in progress',
      kind: { 'full-time': 'Full-time', freelance: 'Freelance', 'own-business': 'Own business' },
    },
    studio: {
      description: "Studio Seven, the design studio of Pedro Lucas and Letycia: visual identity, stationery and social media.",
      services: 'What I do',
      clients: 'Brands',
      work: 'Work',
      contact: 'Contact',
      instagram: 'Studio Instagram',
    },
    cv: {
      title: 'Resume',
      description: 'Resume of Pedro Lucas in development and design versions.',
      intro: 'Pick a version. Each one selects the experience and projects most relevant to the field.',
      open: 'Open',
      print: 'Print / save as PDF',
      summary: 'Summary',
      experience: 'Experience',
      projects: 'Selected projects',
      skills: 'Skills',
      education: 'Education',
      certifications: 'Certifications',
      languages: 'Languages',
      back: 'Resume',
      printHint: 'Tip: in the print dialog choose "Save as PDF" and turn off headers and footers.',
    },
  },
}
