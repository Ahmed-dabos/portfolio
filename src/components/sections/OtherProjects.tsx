"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Code2, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "COUVZ",
    subtitle: "Full-Stack E-Commerce Platform & Admin CMS",
    desc: "A full-stack e-commerce storefront and admin control dashboard. Built with Next.js 16, Drizzle ORM, and Supabase to handle multi-variant catalogs, cart & checkout flows, inventory movements, and dynamic website management.",
    highlights: [
      "Storefront with search, collections, variant selection, persistent guest/user carts, checkout, and return requests.",
      "Protected admin dashboard for managing products, orders, stock movements, CMS pages, menus, banners, and popups.",
      "Media library with resumable uploads (tus-js-client) and HMAC-SHA256 webhook cache revalidation.",
    ],
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Drizzle ORM",
      "PostgreSQL",
      "Supabase",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS v4",
      "React Hook Form",
      "Zod",
    ],
    github: "https://github.com/Ahmed-dabos/couvz-store",
    demo: "https://couvz.com",
    demoLabel: "Live Site",
  },
  {
    title: "hoSpital",
    subtitle: "Healthcare Platform & Clinical CMS",
    desc: "A full-stack hospital platform pairing a public patient-facing site with an authenticated clinical management dashboard for organizing medical departments, physicians, and structured clinical content.",
    highlights: [
      "Dynamic clinical department and physician profile pages with a consultation booking interface.",
      "Supabase Auth protected dashboard for creating, editing, archiving, and deleting departments and physicians.",
      "Drizzle ORM schema with Row-Level Security, typed JSONB rich content via Tiptap, and Supabase Storage uploads.",
    ],
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Drizzle ORM",
      "PostgreSQL",
      "Supabase",
      "Tiptap",
      "shadcn/ui",
      "Tailwind CSS v4",
      "React Hook Form",
      "Zod",
    ],
    github: "https://github.com/Ahmed-dabos/hoSpital",
    demo: "https://ho-spital.vercel.app",
    demoLabel: "Live Demo",
  },
];

export function OtherProjects() {
  return (
    <section className="py-24 bg-card/30 border-y border-border/50">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Other Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Full-stack web applications built with Next.js, Drizzle ORM, and
            Supabase — combining type-safe databases, authentication, and
            custom dashboards.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all shadow-sm hover:shadow-md relative flex flex-col h-full"
            >
              <div className="mb-4">
                <span className="inline-block text-xs font-medium text-accent mb-2">
                  {project.subtitle}
                </span>
                <h3 className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {project.desc}
              </p>

              <ul className="space-y-2.5 mb-6 flex-1">
                {project.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-muted/50 text-muted-foreground rounded text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-6 mt-auto pt-4 border-t border-border">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 text-sm font-medium"
                >
                  <Code2 className="w-4 h-4" />
                  Source Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 text-sm font-medium"
                >
                  <ExternalLink className="w-4 h-4" />
                  {project.demoLabel}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
