import excerpts from "./excerpts.json";

export type ExcerptId = keyof typeof excerpts;

export interface CodeExcerpt {
  file: string;
  url: string;
  /** Número da primeira linha no arquivo original. */
  start: number;
  /** Índices das linhas destacadas, a partir de zero. */
  marked: number[];
  lines: string[];
}

export interface Reading {
  id: ExcerptId;
  tab: string;
  note: string;
}

export interface Project {
  name: string;
  summary: string;
  stack: string;
  readings: Reading[];
  links: { label: string; href: string }[];
}

export const getExcerpt = (id: ExcerptId): CodeExcerpt => excerpts[id];

const GITHUB = "https://github.com/LsSens";

/** Do mais ao menos relevante em código. Os trechos vêm dos repositórios, sem edição. */
export const PROJECTS: Project[] = [
  {
    name: "Nexo Assist",
    summary:
      "Service desk de TI com um agente de IA. A pessoa descreve o problema, o agente consulta os chamados dela e só grava depois da confirmação. O modelo interpreta o texto; prioridade, prazo e permissão ficam em código testado.",
    stack: "TypeScript, Next.js, Mastra, SQLite e Vitest",
    readings: [
      {
        id: "nexo-duplicado",
        tab: "Chamado repetido",
        note: "Antes de abrir um chamado, o agente procura outro igual. Se já existe um aberto, atualiza. Se foi resolvido há até 7 dias, reabre.",
      },
      {
        id: "nexo-sla",
        tab: "Prazo em horas úteis",
        note: "O prazo atravessa a noite e o fim de semana. Cada volta gasta o que resta do expediente e continua no próximo dia útil.",
      },
      {
        id: "nexo-privacidade",
        tab: "Privacidade",
        note: "O filtro pelo dono do chamado está na própria consulta. Quem pede o chamado de outra pessoa não descobre nem se ele existe.",
      },
    ],
    links: [{ label: "Código do Nexo Assist", href: `${GITHUB}/nexo-assist` }],
  },
  {
    name: "Zero-Doc",
    summary:
      "Ferramenta de linha de comando que lê o código de uma API, em várias linguagens, e gera a documentação com IA. Por trás dela há um serviço com contas, créditos e pagamento.",
    stack: "TypeScript, Node.js, AWS Lambda, MongoDB, Stripe e Gemini",
    readings: [
      {
        id: "zero-webhook",
        tab: "Pagamento repetido",
        note: "O Stripe pode avisar o mesmo pagamento mais de uma vez. O serviço confere se a sessão já foi concluída antes de somar créditos.",
      },
      {
        id: "zero-limpeza",
        tab: "Resposta da IA",
        note: "A IA pode devolver a mesma rota duas vezes. O método e o caminho formam a chave que elimina a repetição.",
      },
    ],
    links: [
      { label: "Código da ferramenta", href: `${GITHUB}/zero-doc` },
      { label: "Código do serviço", href: `${GITHUB}/zero-doc-api` },
      { label: "Pacote no npm", href: "https://www.npmjs.com/package/zero-doc" },
    ],
  },
  {
    name: "Backend ERP",
    summary:
      "API de ERP com usuários, papéis de acesso e conexão com o Mercado Livre. Rotas, regras e acesso a dados ficam em camadas separadas, com testes em cada uma.",
    stack: "TypeScript, Express, DynamoDB, AWS Cognito e Jest",
    readings: [
      {
        id: "erp-chaves",
        tab: "Modelagem no DynamoDB",
        note: "As chaves são montadas a partir das consultas: integrações por usuário, por marketplace e por status, sem varrer a tabela.",
      },
    ],
    links: [{ label: "Código do Backend ERP", href: `${GITHUB}/backend-erp` }],
  },
  {
    name: "Article System",
    summary:
      "API de artigos com três papéis: quem administra, quem edita e quem lê. Sobe com um comando no Docker, já com banco, migrações e usuários de exemplo.",
    stack: "TypeScript, NestJS, PostgreSQL, TypeORM e Docker",
    readings: [
      {
        id: "artigos-dono",
        tab: "Dono do artigo",
        note: "Ter o papel de editor não basta. O serviço também confere se o artigo é da pessoa que está tentando mudar.",
      },
      {
        id: "artigos-rota",
        tab: "Papel na rota",
        note: "Cada rota declara quem pode usá-la. A verificação fica em um só lugar e vale para o controlador inteiro.",
      },
    ],
    links: [{ label: "Código do Article System", href: `${GITHUB}/article-system` }],
  },
];

export const MORE_PROJECTS = [
  {
    name: "Backend E-commerce",
    description: "API de loja white-label em Express e MongoDB, com imagens no S3.",
    href: `${GITHUB}/backend-ecommerce`,
  },
  {
    name: "Marcos Faria Advocacia",
    description: "Site de um escritório de advocacia de Santos.",
    href: "https://marcosfariaadvocacia.vercel.app",
  },
  {
    name: "Este portfólio",
    description: "React e TypeScript, com uma IA que responde sobre o meu trabalho.",
    href: `${GITHUB}/portfolio`,
  },
];
