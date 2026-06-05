"use client";

import { motion } from "framer-motion";
import { Trophy, Users, Share2 } from "lucide-react";
import { achievements } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";

const iconMap = {
  trophy: Trophy,
  leadership: Users,
  linkedin: Share2,
};

export function Leadership() {
  return (
    <section id="leadership" className="section-padding relative">
      <div className="container-custom">
        <SectionHeader
          label="Achievements"
          title="Leadership & Highlights"
          description="Hackathons, project leadership, and community engagement."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] || Trophy;
            return (
              <RevealOnScroll key={item.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="glass rounded-2xl p-6 h-full glow-hover group"
                >
                  <div className="p-3 rounded-xl bg-secondary/10 w-fit mb-4 group-hover:bg-secondary/20 transition-colors">
                    <Icon className="text-secondary" size={24} />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-accent mb-3">{item.subtitle}</p>
                  <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                </motion.div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
