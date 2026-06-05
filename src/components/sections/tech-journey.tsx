"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { techJourney } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";

export function TechJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 pointer-events-none" />

      <div className="container-custom relative">
        <SectionHeader
          label="Roadmap"
          title="Tech Journey"
          description="My evolution as a developer from first code to career goals."
        />

        <div ref={containerRef} className="max-w-4xl mx-auto relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-border md:-translate-x-1/2 rounded-full overflow-hidden">
            <motion.div
              className="w-full bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-400 origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          {techJourney.map((item, i) => (
            <RevealOnScroll key={item.year} delay={i * 0.15}>
              <div
                className={`relative flex items-center gap-8 mb-12 last:mb-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:block flex-1" />
                <motion.div
                  whileInView={{ scale: [0.8, 1.1, 1] }}
                  viewport={{ once: true }}
                  className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 border-4 border-background md:-translate-x-1/2 z-10"
                />
                <div className="flex-1 ml-16 md:ml-0">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass rounded-2xl p-6 glow-hover"
                  >
                    <span className="text-2xl font-bold gradient-text">{item.year}</span>
                    <h3 className="font-semibold text-lg mt-2 mb-2">{item.title}</h3>
                    <p className="text-sm text-muted">{item.description}</p>
                  </motion.div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
