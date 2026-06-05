"use client";

import { motion } from "framer-motion";
import { GraduationCap, Target, Award } from "lucide-react";
import { education, stats } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";
import { AnimatedCounter } from "@/components/effects/animated-counter";
import { Card, CardContent } from "@/components/ui/card";

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <SectionHeader
          label="About Me"
          title="Who I Am"
          description="A passionate CSE student building the future through code, AI, and cloud technologies."
        />

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <RevealOnScroll delay={0.1}>
            <Card className="glass glow-hover h-full">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <GraduationCap className="text-primary" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold">Education Timeline</h3>
                </div>
                <div className="space-y-6">
                  {education.map((item, i) => (
                    <motion.div
                      key={item.degree}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="relative pl-6 border-l-2 border-primary/30"
                    >
                      <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-primary" />
                      <h4 className="font-semibold">{item.degree}</h4>
                      <p className="text-sm text-muted">{item.institution}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-muted-foreground">{item.period}</span>
                        <span className="text-sm font-medium text-accent">
                          CGPA: {item.cgpa}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <Card className="glass glow-hover h-full">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-secondary/10">
                    <Target className="text-secondary" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold">Career Objective</h3>
                </div>
                <p className="text-muted leading-relaxed mb-6">
                  Aspiring Software Engineer specializing in AI-powered applications,
                  full-stack development, and cloud-native solutions. Seeking
                  opportunities to contribute to innovative projects while continuing
                  to grow as a developer and problem solver.
                </p>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-accent/10 border border-accent/20">
                  <Award className="text-accent shrink-0" size={20} />
                  <p className="text-sm">
                    Batch <span className="font-semibold text-accent">2027</span> ·
                    Computer Science Engineering
                  </p>
                </div>
              </CardContent>
            </Card>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <RevealOnScroll key={stat.label} delay={i * 0.1}>
              <motion.div
                whileHover={{ scale: 1.05, y: -4 }}
                className="glass rounded-2xl p-6 text-center glow-hover cursor-default"
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.type === "counter" ? (
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  ) : (
                    stat.display
                  )}
                </div>
                <p className="text-sm text-muted">{stat.label}</p>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
