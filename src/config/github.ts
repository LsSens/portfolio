export const GITHUB_CONFIG = {
  USERNAME: 'LsSens',
  BASE_URL: 'https://api.github.com',
  USER_PROFILE_URL: 'https://github.com/LsSens',
  /** Projetos próprios em destaque, na ordem de exibição. */
  FEATURED: [
    { name: 'nexo-assist', description: 'Service desk de TI com agente de IA: conversa, consulta chamados e só grava depois da confirmação.' },
    { name: 'zero-doc', description: 'Ferramenta de linha de comando que lê o código de uma API e gera a documentação com IA.' },
    { name: 'zero-doc-api', description: 'Serviço que dá suporte ao Zero-Doc, com autenticação e créditos.' },
    { name: 'article-system', description: 'Gestão de artigos com autenticação JWT e permissões por papel, em NestJS e PostgreSQL.' },
    { name: 'marcosfariaadvocacia', description: 'Site de um escritório de advocacia de Santos, SP.' },
    { name: 'portfolio', description: 'Este site, com uma IA que responde sobre o meu trabalho.' },
  ],
  MAX_REPOS: 100,
  IMAGE_FALLBACK: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&crop=center'
} as const;
