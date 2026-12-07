import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "../pages/HomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gustavo Donadei — Estudante de tecnologia e desenvolvimento de sistemas" },
      { name: "description", content: "Portfólio de Gustavo Donadei, 17 anos, de Mogi das Cruzes: desenvolvimento web, front-end, banco de dados e IoT." },
      { property: "og:title", content: "Gustavo Donadei — Estudante de tecnologia e desenvolvimento de sistemas" },
      { property: "og:description", content: "Projetos práticos: front-end, SQL, MySQL, PostgreSQL e IoT." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
