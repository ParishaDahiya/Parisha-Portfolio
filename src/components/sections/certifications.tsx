"use client";

import { motion } from "framer-motion";
import { Award, Cloud } from "lucide-react";
import { certifications } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";

const iconMap = {
  cloud: Cloud,
  aws: Award,
};

export function Certifications() {
  return (
    <section id="certifications" className="section-padding">
      <div className="container-custom">
        <SectionHeader
          label="Certifications"
          title="Credentials"
          description="Professional certifications in cloud computing and AWS."
        />

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert, i) => {
            const Icon = iconMap[cert.icon as keyof typeof iconMap] || Award;
            return (
              <RevealOnScroll key={cert.title} delay={i * 0.15}>
                <motion.div
                  whileHover={{ scale: 1.03, y: -4 }}
                  className="glass rounded-2xl p-8 glow-hover relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative flex items-start gap-4">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-400 text-white shrink-0">
                      <Icon size={28} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{cert.title}</h3>
                      <p className="text-sm text-muted">{cert.issuer}</p>
                    </div>
                  </div>
                </motion.div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
