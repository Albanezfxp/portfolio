// MOCK: substituir pelos dados reais quando estiverem definidos
export const profile = {
  initials: 'GA',
  name: 'Gabriel Albanez',
  role: 'Desenvolvedor Full Stack',
  location: 'João Pessoa, Brasil',
  locationShort: 'João Pessoa, PB',
  year: '2026',
  heroTag: 'Gabriel Albanez',
}

export const navLinks = [
  { label: 'Stack', href: '#stack' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Experiência', href: '#exp' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Certificações', href: '#certs' },
  { label: 'Contato', href: '#contato' },
]

// Hero: tagline e estatísticas (direção "Arctic OS")
export const heroTagline =
  'Desenvolvedor full stack. APIs, painéis e produtos web sob medida — do modelo de dados ao deploy.'
export const heroStats = ['3 anos de prática', '12 certificações', '4 projetos entregues']
export const heroFooter = ['Do banco à interface', 'Da API ao deploy']

export const about =
  'Desenvolvedor full stack com 3 anos de experiência em Java, Node.js, TypeScript e React. Construo APIs e aplicações web e mobile, com visão de produto para transformar problemas complexos em soluções escaláveis.'

export const contactLinks = [
  { label: 'Email', value: 'gabrielalbanez2701@gmail.com', href: 'mailto:gabrielalbanez2701@gmail.com', icon: '↗', copy: true },
  {
    label: 'LinkedIn',
    value: 'gabriel-albanez',
    href: 'https://www.linkedin.com/in/gabriel-albanez-801820262/',
    external: true,
    icon: '↗',
  },
  { label: 'GitHub', value: 'Albanezfxp', href: 'https://github.com/Albanezfxp', external: true, icon: '↗' },
  // PDF em public/; `download` define o nome do arquivo salvo
  {
    label: 'Currículo',
    value: 'Baixar PDF',
    href: '/Gabriel-Albanez-Curriculo.pdf',
    download: 'Gabriel-Albanez-Curriculo.pdf',
    icon: '↓',
  },
]
