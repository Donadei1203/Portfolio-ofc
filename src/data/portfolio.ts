import danielCaesarImage from "../assets/DanielC.png";
import aapmImage from "../assets/aapm.png";
import pulsePcImage from "../assets/pulsepc.png";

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
    slug: "daniel-caesar", n: "01", title: "Daniel Caesar", desc: "Um percurso pela música e pelos álbuns do artista.", tags: "Site musical", year: "2026",
    href: "https://donadei1203.github.io/DC/", image: danielCaesarImage,
    problem: "Queria reunir em um só lugar a trajetória, os álbuns e a estética do Daniel Caesar, algo que normalmente fica espalhado entre plataformas de streaming e redes sociais.",
    challenge: "Organizar bastante conteúdo (discografia, imagens, textos) de forma navegável e fazer a página funcionar bem no computador e no celular usando só HTML, CSS e JavaScript.",
    result: "Um site publicado no GitHub Pages que apresenta o artista de forma visual e direta, e que me ajudou a praticar estrutura de páginas, layout responsivo e publicação.",
  },
  {
    slug: "aapm", n: "02", title: "AAPM", desc: "Afiliados, camisetas, patrimônios e armários em um só lugar.", tags: "Sistema de gestão", year: "2026",
    href: "https://github.com/Donadei1203/TCC_AAPM26.git", image: aapmImage,
    problem: "A AAPM controlava afiliados, venda de camisetas, patrimônio e aluguel de armários de forma manual, o que gerava retrabalho e informações desencontradas.",
    challenge: "Modelar um banco de dados que relacionasse afiliados, camisetas, patrimônios e armários sem duplicar informação, e criar telas simples para quem não é da área de tecnologia.",
    result: "Um sistema de gestão (TCC) com login e cadastros centralizados, em que os dados ficam organizados no banco e qualquer consulta é feita em poucos cliques.",
  },
  {
    slug: "pulsepc", n: "03", title: "PulsePC", desc: "Desempenho do computador em tempo real, do desktop ao app mobile.", tags: "Monitoramento · Mobile", year: "2026",
    image: pulsePcImage,
    problem: "Acompanhar o uso de processador, memória e armazenamento normalmente exige abrir ferramentas diferentes, e não dá para ver isso longe do computador.",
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
