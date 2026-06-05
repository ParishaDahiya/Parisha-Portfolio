"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { experience } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent pointer-events-none" />

      <div className="container-custom relative">
        <SectionHeader
          label="Experience"
          title="Work History"
          description="Professional experience and internships in software development."
        />

        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent md:-translate-x-1/2" />

          {experience.map((exp, i) => (
            <RevealOnScroll key={exp.role} delay={i * 0.2}>
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-16 md:pl-0 md:grid md:grid-cols-2 md:gap-8 mb-12 last:mb-0"
              >
                <div
                  className={`md:text-right ${i % 2 === 1 ? "md:order-2 md:text-left" : ""}`}
                >
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 border-4 border-background md:-translate-x-1/2 z-10" />
                  <span className="text-sm text-accent font-medium">{exp.period}</span>
                </div>

                <div
                  className={`glass rounded-2xl p-6 glow-hover ${i % 2 === 1 ? "md:order-1" : ""}`}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                      <Briefcase className="text-primary" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{exp.role}</h3>
                      <p className="text-muted text-sm">{exp.company}</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {exp.achievements.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted">
                        <CheckCircle2 className="text-accent shrink-0 mt-0.5" size={16} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
