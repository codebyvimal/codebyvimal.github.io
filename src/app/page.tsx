"use client";
import React from "react";
import Marquee from "@/components/ui/marquee";
import { SparklesCore } from "@/components/ui/sparkles";
import SocialButtons from "@/components/social-buttons";

import { MarqueeDemo } from "@/components/marquee-demo";

const projects = [
  {
    title: "Project Alpha",
    description: "A revolutionary AI-driven platform for automated code reviews.",
    link: "#",
  },
  {
    title: "Nebula Dashboard",
    description: "Beautiful analytics dashboard with real-time data visualization.",
    link: "#",
  },
  {
    title: "Quantum E-Commerce",
    description: "High-performance storefront built with Next.js and Shopify.",
    link: "#",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-purple-500/30">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden rounded-md">
        <div className="w-full absolute inset-0 h-screen">
          <SparklesCore
            id="tsparticlesfullpage"
            background="transparent"
            minSize={0.6}
            maxSize={1.4}
            particleDensity={100}
            className="w-full h-full"
            particleColor="#FFFFFF"
          />
        </div>
        <div className="z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 font-sans tracking-tight">
            Vimal
          </h1>
          <p className="mt-4 text-neutral-300 max-w-lg mx-auto text-lg md:text-xl">
            Crafting digital experiences with precision and passion. Building the future of the web, one component at a time.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-neutral-200 transition-colors">
              View Work
            </button>
            <button className="px-8 py-3 rounded-full bg-transparent border border-neutral-600 text-white font-semibold hover:bg-neutral-800 transition-colors">
              Contact Me
            </button>
          </div>
          <SocialButtons />
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 bg-neutral-950 relative overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-black to-black pointer-events-none"></div>
        <div className="z-10 w-full max-w-5xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-neutral-200">
            Tech Arsenal
          </h2>
          
          <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-lg bg-background md:shadow-xl">
            <MarqueeDemo />
            
            {/* Gradient masks for marquee */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-neutral-950 dark:from-background"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-neutral-950 dark:from-background"></div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 bg-black">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-neutral-200">
            Selected Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <div 
                key={i} 
                className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/30 p-8 hover:bg-neutral-800/50 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <h3 className="text-2xl font-semibold mb-3 text-neutral-100 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="text-neutral-400 group-hover:text-neutral-300 transition-colors mb-8">
                  {project.description}
                </p>
                <a 
                  href={project.link}
                  className="inline-flex items-center text-sm font-medium text-purple-400 hover:text-purple-300"
                >
                  View Project
                  <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-neutral-900 text-center text-neutral-500">
        <p>© {new Date().getFullYear()} Vimal. All rights reserved.</p>
      </footer>
    </main>
  );
}
