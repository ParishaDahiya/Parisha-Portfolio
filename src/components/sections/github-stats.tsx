"use client";

import { motion } from "framer-motion";
import { Star, GitFork, Users, Code2 } from "lucide-react";
import Link from "next/link";
import { githubStats, personalInfo } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";
import { AnimatedCounter } from "@/components/effects/animated-counter";

export function GitHubStats() {
  const statCards = [
    { icon: GitFork, label: "Repositories", value: githubStats.stats.repos },
    { icon: Star, label: "Stars", value: githubStats.stats.stars },
    { icon: Users, label: "Followers", value: githubStats.stats.followers },
    { icon: Code2, label: "Contributions", value: githubStats.stats.contributions },
  ];

  return (
    <section id="github" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="container-custom relative">
        <SectionHeader
          label="GitHub"
          title="Open Source Activity"
          description="Coding activity and language breakdown from GitHub."
        />

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat, i) => (
            <RevealOnScroll key={stat.label} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-6 text-center glow-hover"
              >
                <stat.icon className="mx-auto mb-3 text-primary" size={24} />
                <div className="text-2xl font-bold gradient-text">
                  <AnimatedCounter value={stat.value} />
                </div>
                <p className="text-sm text-muted mt-1">{stat.label}</p>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <RevealOnScroll>
            <div className="glass rounded-2xl p-6 glow-hover">
              <h3 className="font-semibold mb-4">Contribution Graph</h3>
              <div className="grid grid-cols-12 gap-1">
                {Array.from({ length: 84 }).map((_, i) => {
                  const opacity = ((i * 7 + 13) % 10) / 10 * 0.8 + 0.1;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: (i % 12) * 0.02 }}
                      className="aspect-square rounded-sm"
                      style={{
                        backgroundColor: `rgba(59, 130, 246, ${opacity})`,
                      }}
                    />
                  );
                })}
              </div>
              <p className="text-xs text-muted mt-4">
                Visit{" "}
                <Link
                  href={personalInfo.github}
                  target="_blank"
                  className="text-primary hover:underline"
                >
                  @{githubStats.username}
                </Link>{" "}
                for live stats
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15}>
            <div className="glass rounded-2xl p-6 glow-hover">
              <h3 className="font-semibold mb-6">Most Used Languages</h3>
              <div className="space-y-4">
                {githubStats.languages.map((lang, i) => (
                  <div key={lang.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{lang.name}</span>
                      <span className="text-muted">{lang.percentage}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-foreground/10 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
