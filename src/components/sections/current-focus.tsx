"use client";

import { motion } from "framer-motion";
import { currentFocus } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";

export function CurrentFocus() {
  return (
    <section id="focus" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/5 via-transparent to-primary/5 pointer-events-none" />

      <div className="container-custom relative">
        <SectionHeader
          label="Current Focus"
          title="Learning Now"
          description="Areas I'm actively developing and improving."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {currentFocus.map((item, i) => (
            <RevealOnScroll key={item.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-5 glow-hover h-full"
              >
                <h3 className="font-semibold text-sm mb-2">{item.title}</h3>
                <p className="text-xs text-muted mb-4 leading-relaxed">{item.description}</p>
                <div className="h-1.5 rounded-full bg-foreground/10 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.1 }}
                  />
                </div>
                <p className="text-xs text-accent mt-2 text-right">{item.progress}%</p>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
