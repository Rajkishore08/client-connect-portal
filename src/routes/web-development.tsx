import { createFileRoute } from "@tanstack/react-router";
import { WebDevelopmentView } from "@/components/views/WebDevelopmentView";

export const Route = createFileRoute("/web-development")({
  head: () => ({
    meta: [
      { title: "Top Web Development Company USA | Custom SaaS & AI Agents" },
      {
        name: "description",
        content:
          "Premier web development company in USA. Specializing in custom SaaS platforms, AI agent integration, Next.js web applications, and enterprise software engineering.",
      },
      {
        name: "keywords",
        content:
          "web development company in usa, custom saas development usa, ai agent engineering, react nextjs developers, enterprise software development",
      },
      { property: "og:title", content: "Top Web Development Company USA | Custom SaaS & AI Agents" },
      {
        property: "og:description",
        content:
          "Custom web apps, enterprise SaaS engineering, AI agents & RAG vector search platforms built by top USA software engineers.",
      },
      { property: "og:url", content: "https://www.oneworldsolutionsusa.com/web-development" },
    ],
    links: [{ rel: "canonical", href: "https://www.oneworldsolutionsusa.com/web-development" }],
  }),
  component: WebDevelopmentView,
});
