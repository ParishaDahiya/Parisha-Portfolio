"use client";

import { useState } from "react";
import { Phone, Mail, Send, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social-icons";
import Link from "next/link";
import { personalInfo } from "@/lib/data";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";
import { MagneticButton } from "@/components/effects/magnetic-button";
import { Button } from "@/components/ui/button";

const contactItems = [
  { icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
  { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: LinkedInIcon, label: "LinkedIn", value: "parisha-dahiya", href: personalInfo.linkedin },
  { icon: GitHubIcon, label: "GitHub", value: "ParishaDahiya", href: personalInfo.github },
];

export function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${personalInfo.email}?subject=Portfolio Contact from ${formState.name}&body=${encodeURIComponent(formState.message)}`;
    window.location.href = mailto;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-custom">
        <SectionHeader
          label="Contact"
          title="Get In Touch"
          description="Have a project in mind or want to connect? I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <RevealOnScroll>
            <div className="glass rounded-2xl p-8 glow-hover h-full">
              <h3 className="text-xl font-semibold mb-6 gradient-text">Contact Info</h3>
              <div className="space-y-5">
                {contactItems.map(({ icon: Icon, label, value, href }) => (
                  <Link
                    key={label}
                    href={href}
                    target={label === "Phone" || label === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-foreground/5 transition-all group"
                  >
                    <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wide">{label}</p>
                      <p className="font-medium group-hover:text-primary transition-colors">{value}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="flex items-center gap-2 mt-8 text-sm text-muted">
                <MapPin size={16} className="text-accent" />
                India · Available for Remote & On-site
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15}>
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 glow-hover">
              <h3 className="text-xl font-semibold mb-6">Send a Message</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-foreground/5 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-foreground/5 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <textarea
                  placeholder="Your Message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-foreground/5 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                />
              </div>
              <MagneticButton className="mt-6 w-full">
                <Button type="submit" variant="gradient" size="lg" className="w-full">
                  <Send size={18} />
                  {submitted ? "Opening Email..." : "Send Message"}
                </Button>
              </MagneticButton>
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
