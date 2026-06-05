import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MouseSpotlight } from "@/components/effects/mouse-spotlight";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Parisha | Software Developer & AI Enthusiast",
  description:
    "Portfolio of Parisha — Computer Science Engineering student (Batch 2027) specializing in Software Development, AI, Full Stack Development, and Cloud Computing.",
  keywords: [
    "Parisha",
    "Software Developer",
    "AI Enthusiast",
    "Full Stack Developer",
    "Cloud Computing",
    "Portfolio",
    "CSE",
    "Batch 2027",
  ],
  authors: [{ name: "Parisha" }],
  openGraph: {
    title: "Parisha | Software Developer & AI Enthusiast",
    description:
      "Computer Science Engineering student passionate about AI-powered solutions, modern web applications, and scalable software systems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Parisha | Software Developer & AI Enthusiast",
    description:
      "Portfolio showcasing AI, full-stack, and cloud computing projects.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>
          <MouseSpotlight />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
