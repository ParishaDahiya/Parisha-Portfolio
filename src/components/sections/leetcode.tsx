"use client";

import { motion } from "framer-motion";
import { Code2, Trophy, Target, Flame } from "lucide-react";
import { leetcodeStats } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";
import { AnimatedCounter } from "@/components/effects/animated-counter";
import { Badge } from "@/components/ui/badge";

export function LeetCode() {
  const difficulties = [
    { label: "Easy", value: leetcodeStats.easy, color: "bg-green-500" },
    { label: "Medium", value: leetcodeStats.medium, color: "bg-yellow-500" },
    { label: "Hard", value: leetcodeStats.hard, color: "bg-red-500" },
  ];

  const badges = [
    { icon: Code2, label: "50 Days Badge", color: "text-blue-400" },
    { icon: Flame, label: "Streak Master", color: "text-orange-400" },
    { icon: Trophy, label: leetcodeStats.ranking, color: "text-yellow-400" },
    { icon: Target, label: "Problem Solver", color: "text-green-400" },
  ];

  return (
    <section id="leetcode" className="section-padding">
      <div className="container-custom">
        <SectionHeader
          label="LeetCode"
          title="Coding Progress"
          description="Continuous practice in data structures and algorithms."
        />

        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <RevealOnScroll className="lg:col-span-1">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="glass rounded-2xl p-8 text-center glow-hover h-full flex flex-col justify-center"
            >
              <div className="text-6xl font-bold gradient-text mb-2">
                <AnimatedCounter value={leetcodeStats.solved} />
              </div>
              <p className="text-muted mb-4">Problems Solved</p>
              <Badge variant="accent" className="mx-auto">
                {leetcodeStats.ranking}
              </Badge>
            </motion.div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1} className="lg:col-span-1">
            <div className="glass rounded-2xl p-8 glow-hover h-full">
              <h3 className="font-semibold mb-6">By Difficulty</h3>
              <div className="space-y-4">
                {difficulties.map((d, i) => (
                  <div key={d.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{d.label}</span>
                      <span className="font-medium">{d.value}</span>
                    </div>
                    <div className="h-2 rounded-full bg-foreground/10 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${d.color}`}
                        initial={{ width: 0 }}
                        whileInView={{
                          width: `${(d.value / leetcodeStats.solved) * 100}%`,
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2} className="lg:col-span-1">
            <div className="glass rounded-2xl p-8 glow-hover h-full">
              <h3 className="font-semibold mb-6">Badges</h3>
              <div className="grid grid-cols-2 gap-4">
                {badges.map((badge) => (
                  <motion.div
                    key={badge.label}
                    whileHover={{ y: -4 }}
                    className="flex flex-col items-center p-4 rounded-xl bg-foreground/5 text-center"
                  >
                    <badge.icon className={`mb-2 ${badge.color}`} size={24} />
                    <span className="text-xs text-muted">{badge.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
