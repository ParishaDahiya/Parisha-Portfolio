"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";
import { MagneticButton } from "@/components/effects/magnetic-button";
import { Button } from "@/components/ui/button";

export function RecruiterCTA() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <RevealOnScroll>
          <motion.div
            whileInView={{ scale: [0.98, 1] }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 animate-gradient" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

            <div className="relative px-8 py-16 md:py-20 text-center text-white">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 5 }}
                className="inline-block mb-4"
              >
                <Sparkles size={32} />
              </motion.div>

              <h2 className="text-2xl md:text-4xl font-bold mb-4 max-w-3xl mx-auto leading-tight">
                Looking for an enthusiastic Software Engineer Intern or Full-Time Developer?
              </h2>
              <p className="text-white/80 mb-8 max-w-xl mx-auto">
                I&apos;m open to internships and full-time opportunities in software
                development, AI, and cloud engineering.
              </p>

              <MagneticButton>
                <Button
                  size="lg"
                  className="bg-white text-navy hover:bg-white/90 shadow-xl"
                  asChild
                >
                  <Link href="#contact">
                    Let&apos;s Connect
                    <ArrowRight size={18} />
                  </Link>
                </Button>
              </MagneticButton>
            </div>
          </motion.div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
