"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social-icons";
import Link from "next/link";
import { personalInfo } from "@/lib/data";

const socialLinks = [
  { href: personalInfo.github, icon: GitHubIcon, label: "GitHub" },
  { href: personalInfo.linkedin, icon: LinkedInIcon, label: "LinkedIn" },
  { href: `mailto:${personalInfo.email}`, icon: Mail, label: "Email" },
];

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-border bg-card/50">
      <div className="container-custom section-padding !py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-muted text-sm">
            Built with <span className="text-red-400">❤️</span> by{" "}
            <span className="gradient-text font-semibold">{personalInfo.name}</span>
          </p>

          <div className="flex items-center gap-4">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2.5 rounded-full glass hover:glow-hover transition-all duration-300 text-muted hover:text-primary"
              >
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>
      </div>

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 text-white shadow-lg glow-primary hover:scale-110 transition-transform"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
