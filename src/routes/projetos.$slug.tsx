import { createFileRoute, notFound } from "@tanstack/react-router";
import { projects } from "../data/portfolio";
import { ProjectPage } from "../pages/ProjectPage";

export const Route = createFileRoute("/projetos/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title} — Gustavo Donadei` },
      { name: "description", content: loaderData?.desc ?? "" },
      { property: "og:title", content: `${loaderData?.title} — Gustavo Donadei` },
      { property: "og:description", content: loaderData?.desc ?? "" },
    ],
  }),
  component: () => <ProjectPage project={Route.useLoaderData()} />,
});
