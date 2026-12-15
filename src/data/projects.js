// Capas: coloque o arquivo em public/projects/<slug>.webp (ou ajuste `cover`).
// Se o arquivo não existir, o card mostra um placeholder com as iniciais.
// `url: null` exibe o selo "Em andamento" no lugar do botão.
export const projects = [
  {
    id: 'automarket',
    title: 'AutoMarket',
    description:
      'Sistema white-label para lojas de veículos usados: cada loja recebe site público com catálogo e painel admin com métricas de vendas e contatos.',
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'React', 'Vite', 'TypeScript'],
    url: 'https://automarket-navy-ten.vercel.app',
    cover: '/projects/automarket.webp',
  },
  {
    id: 'comandai',
    title: 'ComandAI',
    description:
      'PDV para restaurantes em geral (pizzarias, bares, lanchonetes): mesas e comandas, delivery, cardápio por categorias e análise de vendas. Hoje é uma demo publicada de um único estabelecimento; em evolução para um SaaS multi-tenant, com login, papéis por usuário e pagamento dividido.',
    stack: ['Spring Boot', 'Java 17', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    url: 'https://pizzariapdv-eight.vercel.app',
    cover: '/projects/pdv-pizzaria.webp',
    // versão de tela larga e de celular; `start` pula o carregamento inicial
    video: {
      desktop: { src: '/videos/comandai.webm', start: 4.3 },
      mobile: { src: '/videos/comandai-mobile.webm', start: 3.5, poster: '/projects/comandai-mobile.webp' },
    },
  },
  {
    id: 'dentstudio',
    title: 'DentStudio',
    description:
      'Landing page de clínica odontológica em João Pessoa, apresentando os dentistas e serviços, com atalho direto para agendamento via WhatsApp.',
    stack: ['React', 'TypeScript', 'Vite', 'CSS'],
    url: 'https://www.dentstudio.site',
    cover: '/projects/dentstudio.webp',
    // versão de tela larga e de celular; `start` pula o carregamento inicial
    video: {
      desktop: { src: '/videos/dentstudio.webm', start: 6.4 },
      mobile: { src: '/videos/dentstudio-mobile.webm', start: 6.4, poster: '/projects/dentstudio-mobile.webp' },
    },
  },
  {
    id: 'layne',
    title: 'Layne Personalizados',
    description:
      'E-commerce de canecas, copos, garrafas e azulejos personalizados: o cliente cria a arte e vê como fica no produto antes de pedir. Painel com pedidos, fila de produção, estoque e frete por bairro. Em desenvolvimento.',
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    url: null,
    cover: '/projects/layne.webp',
    // versão de tela larga e de celular; `start` pula o carregamento inicial
    video: {
      desktop: { src: '/videos/layne.webm', start: 7.1 },
      mobile: { src: '/videos/layne-mobile.webm', start: 3.6, poster: '/projects/layne-mobile.webp' },
    },
  },
  {
    id: 'blinkmarket',
    title: 'BlinkMarket',
    description:
      'E-commerce full stack com catálogo de produtos, carrinho, checkout e painel administrativo para gestão de produtos e vendas.',
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'React', 'Vite', 'TypeScript'],
    url: null,
    cover: '/projects/blinkmarket.webp',
  },
]
