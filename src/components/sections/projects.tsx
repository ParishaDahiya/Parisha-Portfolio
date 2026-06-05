"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { GitHubIcon } from "@/components/icons/social-icons";
import { projects } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const themeStyles: Record<string, string> = {
  ai: "from-blue-500/20 via-purple-500/20 to-cyan-400/20",
  vision: "from-purple-500/20 via-pink-500/20 to-violet-500/20",
  web: "from-cyan-400/20 via-blue-500/20 to-indigo-500/20",
};

export function Projects() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-custom">
        <SectionHeader
          label="Portfolio"
          title="Featured Projects"
          description="Showcasing AI, computer vision, and full-stack development work."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <RevealOnScroll key={project.id} delay={i * 0.15}>
              <motion.article
                whileHover={{ y: -8 }}
                className={cn(
                  "group relative rounded-2xl overflow-hidden glass glow-hover h-full flex flex-col",
                  project.theme === "ai" && "border-purple-500/20"
                )}
              >
                {project.theme === "ai" && (
                  <motion.div
                    className="absolute top-4 right-4 z-10"
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                  >
                    <Sparkles className="text-accent" size={20} />
                  </motion.div>
                )}

                <div
                  className={cn(
                    "relative h-48 overflow-hidden bg-gradient-to-br",
                    themeStyles[project.theme]
                  )}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold mb-2 group-hover:gradient-text transition-all">
                    {project.title}
                  </h3>

                  <p
                    className={cn(
                      "text-sm text-muted mb-4 transition-all duration-300",
                      expanded !== project.id && "line-clamp-2"
                    )}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="default">
                        {t}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    <Button variant="gradient" size="sm" asChild>
                      <Link href={project.demo} target="_blank">
                        <ExternalLink size={14} />
                        Live Demo
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={project.github} target="_blank">
                        <GitHubIcon size={14} />
                        GitHub
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        setExpanded(expanded === project.id ? null : project.id)
                      }
                    >
                      {expanded === project.id ? (
                        <>
                          <ChevronUp size={14} /> Less
                        </>
                      ) : (
                        <>
                          <ChevronDown size={14} /> Details
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </motion.article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
