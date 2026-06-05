import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Certifications } from "@/components/sections/certifications";
import { Leadership } from "@/components/sections/leadership";
import { TechJourney } from "@/components/sections/tech-journey";
import { GitHubStats } from "@/components/sections/github-stats";
import { LeetCode } from "@/components/sections/leetcode";
import { CurrentFocus } from "@/components/sections/current-focus";
import { RecruiterCTA } from "@/components/sections/recruiter-cta";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Leadership />
      <TechJourney />
      <GitHubStats />
      <LeetCode />
      <CurrentFocus />
      <RecruiterCTA />
      <Contact />
    </>
  );
}
