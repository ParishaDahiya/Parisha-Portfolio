"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skillCategories } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";
import { cn } from "@/lib/utils";

const categoryColors = [
  "from-blue-500 to-cyan-400",
  "from-purple-500 to-pink-500",
  "from-cyan-400 to-blue-500",
  "from-violet-500 to-purple-500",
  "from-blue-500 to-indigo-500",
];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-secondary/5 pointer-events-none" />

      <div className="container-custom relative">
        <SectionHeader
          label="Skills"
          title="Tech Stack"
          description="Technologies and tools I work with to bring ideas to life."
        />

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {skillCategories.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(i)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === i
                  ? "bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 text-white shadow-lg"
                  : "glass text-muted hover:text-foreground"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <RevealOnScroll>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-12">
            {skillCategories[activeCategory].skills.map((skill, i) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onMouseEnter={() => setHoveredSkill(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
                whileHover={{ y: -8, scale: 1.02 }}
                className={cn(
                  "glass rounded-2xl p-6 text-center cursor-default transition-all duration-300",
                  hoveredSkill === skill && "glow-primary border-primary/30"
                )}
              >
                <div
                  className={cn(
                    "w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br flex items-center justify-center text-white font-bold text-lg",
                    categoryColors[activeCategory % categoryColors.length]
                  )}
                >
                  {skill.charAt(0)}
                </div>
                <p className="font-medium">{skill}</p>
                <div className="mt-3 h-1.5 rounded-full bg-foreground/10 overflow-hidden">
                  <motion.div
                    className={cn(
                      "h-full rounded-full bg-gradient-to-r",
                      categoryColors[activeCategory % categoryColors.length]
                    )}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${70 + (i * 5) % 25}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.2}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((cat, i) => (
              <motion.div
                key={cat.name}
                whileHover={{ scale: 1.02 }}
                className="glass rounded-2xl p-6 glow-hover"
              >
                <h4 className="font-semibold mb-4 gradient-text">{cat.name}</h4>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs rounded-full bg-foreground/5 border border-border hover:border-primary/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
