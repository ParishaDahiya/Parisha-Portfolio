"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, FolderOpen } from "lucide-react";
import { personalInfo, rotatingTitles } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Particles } from "@/components/effects/particles";
import { GradientBlobs } from "@/components/effects/gradient-blobs";
import { Grid3D } from "@/components/effects/grid-3d";
import { RotatingTitle } from "@/components/effects/rotating-title";
import { TypingEffect } from "@/components/effects/typing-effect";
import { MagneticButton } from "@/components/effects/magnetic-button";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <GradientBlobs />
      <Grid3D />
      <Particles />

      <div className="container-custom relative z-10 section-padding pt-32">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative shrink-0"
          >
            <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full gradient-border p-1 glow-primary">
              <div className="w-full h-full rounded-full overflow-hidden bg-card relative">
                <Image
                  src={personalInfo.profileImage}
                  alt={`${personalInfo.name} profile photo`}
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
            <motion.div
              className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-green-500 border-4 border-background"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </motion.div>

          <div className="text-center lg:text-left flex-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-primary font-medium mb-2"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-2xl md:text-3xl mb-6 h-10"
            >
              <RotatingTitle titles={rotatingTitles} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-muted text-lg max-w-xl mx-auto lg:mx-0 mb-8 min-h-[4rem]"
            >
              <TypingEffect text={personalInfo.intro} speed={25} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <MagneticButton>
                <Button variant="gradient" size="lg" asChild>
                  <Link href={personalInfo.resumeUrl} download>
                    <Download size={18} />
                    Download Resume
                  </Link>
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button variant="outline" size="lg" asChild>
                  <Link href="#contact">
                    <Mail size={18} />
                    Contact Me
                  </Link>
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button variant="glass" size="lg" asChild>
                  <Link href="#projects">
                    <FolderOpen size={18} />
                    View Projects
                  </Link>
                </Button>
              </MagneticButton>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Link href="#about" aria-label="Scroll to about section">
              <ArrowDown className="text-muted hover:text-primary transition-colors" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
