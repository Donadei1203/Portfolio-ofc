import danielCaesarAsset from "../assets/daniel-caesar.webp.asset.json";
import aapmAsset from "../assets/aapm-gerenciamento.png.asset.json";
import pulsePcAsset from "../assets/pulsepc-monitor.png.asset.json";

export const nav = [
  ["Sobre", "/#sobre"],
  ["Projetos", "/#projetos"],
  ["Stack", "/#tecnologias"],
  ["Habilidades", "/#habilidades"],
  ["Contato", "/#contato"],
] as const;

export type Project = {
  slug: string; n: string; title: string; desc: string; tags: string; year: string;
  href?: string; image: string; problem: string; challenge: string; result: string;
};

export const projects: Project[] = [
  {
    slug: "daniel-caesar", n: "01", title: "Daniel Caesar", desc: "Site feito para apresentar o curso no Workshop do SENAI.", tags: "Site musical", year: "2026",
    href: "https://donadei1203.github.io/DC/", image: danielCaesarAsset.url,
    problem: "Eu precisava de um site para apresentar no Workshop do SENAI, porque fui selecionado para falar sobre o curso.",
    challenge: "Transformar o conteúdo do curso em uma página que sustentasse uma apresentação: texto e imagem do artista organizados de um jeito que funcionasse na tela projetada e no celular de quem fosse abrir depois.",
    result: "Uma página publicada no GitHub Pages, com o artista e seus álbuns, que serviu de apoio para a apresentação no Workshop do SENAI.",
  },
  {
    slug: "aapm", n: "02", title: "AAPM", desc: "Afiliados, camisetas, patrimônios e armários em um só lugar.", tags: "Sistema de gestão", year: "2026",
    href: "https://github.com/Donadei1203/TCC_AAPM26.git", image: aapmAsset.url,
    problem: "A AAPM precisava de um sistema virtual que gerenciasse seus recursos. Até então, tudo era controlado em planilhas e em folhas de papel.",
    challenge: "Tirar o controle do papel e das planilhas e reunir afiliados, camisetas, patrimônios e armários em um sistema só, com uma tela de acesso e uma área para cada recurso.",
    result: "Um sistema de gestão com as quatro áreas reunidas, no lugar das planilhas e das folhas, desenvolvido como projeto da AAPM.",
  },
  {
    slug: "pulsepc", n: "03", title: "PulsePC", desc: "Desempenho do computador em tempo real: processador, memória e armazenamento, do desktop ao app mobile.", tags: "Monitoramento · Mobile", year: "2026",
    image: pulsePcAsset.url,
    problem: "Eu precisava de um aplicativo para monitorar o desempenho do meu computador em todos os aspectos: processador, memória e armazenamento.",
    challenge: "Coletar os dados de hardware em tempo real e fazer o computador se comunicar com o aplicativo mobile do mesmo projeto, mantendo as informações sincronizadas.",
    result: "Um painel que mostra CPU, RAM e armazenamento ao vivo, com acompanhamento também pelo celular.",
  },
];

export const strong = [
  ["HTML", "Estrutura semântica e acessível.", 5],
  ["CSS", "Layouts responsivos e animações.", 5],
  ["SQL", "A base para consultar e organizar dados.", 5],
  ["JavaScript", "Lógica e interatividade no navegador.", 4],
  ["TypeScript", "Código tipado e mais organizado.", 4],
  ["React", "Interfaces pensadas em componentes.", 4],
  ["MySQL", "Consultas, joins e modelagem no dia a dia.", 4],
  ["PostgreSQL", "Relacionamentos, índices e dados confiáveis.", 4],
  ["Node.js", "Servidor em JavaScript, do script à API.", 3],
  ["Vite", "Ambiente de dev rápido, build sem fricção.", 3],
  ["Python", "Automação, scripts e dados.", 3],
] as const;

export const learning = [
  ["Arduino", "Protótipos e eletrônica para IoT.", 2],
  ["Angular", "Estrutura de aplicação em desenvolvimento.", 2],
  ["PHP", "Noções de servidor e integração com banco.", 2],
] as const;

export const known = ["Python", "JavaScript", "HTML", "CSS", "SQL", "MySQL", "PostgreSQL", "Angular", "TypeScript", "Vite", "Express", "Node.js", "Arduino"];

export const softSkills = ["Boa comunicação", "Trabalho em equipe", "Resolução de problemas", "Proatividade", "Empatia", "Ética profissional", "Trabalhar sob pressão", "Produtivo"] as const;
export const hardSkills = ["Aptidão com programação", "Exatas", "Inglês"] as const;
export const tools = ["Trello", "Pacote Office", "Google NotebookLM", "Google Colab", "Blender"] as const;

export const about = [
  "Tenho interesse em desenvolvimento web, programação e Internet das Coisas (IoT).",
  "Estou desenvolvendo minhas habilidades em programação.",
  "Tenho interesse em desenvolvimento de sites e aplicações web.",
  "Gosto de trabalhar com projetos práticos e resolver problemas por meio da tecnologia.",
  "Meu objetivo é continuar evoluindo como desenvolvedor e construir projetos cada vez melhores, principalmente na parte técnica.",
] as const;

export const facts = [
  ["idade", "17 anos (2009)"],
  ["de", "Mogi das Cruzes, SP"],
  ["estudando", "tecnologia e desenvolvimento de sistemas"],
  ["interesse", "desenvolvimento web, programação e IoT"],
] as const;

export const contacts = [
  ["E-mail", "mailto:gu1203.doman@gmail.com"],
  ["GitHub", "https://github.com/Donadei1203"],
  ["LinkedIn", "https://www.linkedin.com/in/gustavo-d-8083053b0"],
] as const;

export const marquee = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js", "Python", "SQL", "MySQL", "PostgreSQL", "Vite", "Express", "Angular", "Arduino", "IoT"];
