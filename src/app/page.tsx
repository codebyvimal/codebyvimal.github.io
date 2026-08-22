"use client";

import { SparklesCore } from "@/components/ui/sparkles";
import SocialButtons from "@/components/social-buttons";
import { MarqueeDemo } from "@/components/marquee-demo";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-neutral-200 selection:bg-blue-500/30 font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        <div className="w-full absolute inset-0 h-screen pointer-events-none opacity-60">
          <SparklesCore
            id="tsparticlesfullpage"
            background="transparent"
            minSize={0.6}
            maxSize={1.4}
            particleDensity={80}
            className="w-full h-full"
            particleColor="#3b82f6"
          />
        </div>

        <div className="z-10 text-center px-4 max-w-3xl mx-auto flex flex-col items-center mt-12">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-medium text-neutral-400 mb-8">
            <span className="flex h-1.5 w-1.5 rounded-full bg-blue-500"></span>
            Building the future, today
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-center text-white tracking-tight pb-2">
            Vimal Prasath
          </h1>
          
          <p className="mt-6 text-lg md:text-xl text-neutral-400">
            Aspiring AI Engineer <span className="text-neutral-700 mx-2">|</span> Builder by Nature
          </p>
          
          <div className="mt-8 mb-10 text-base md:text-lg text-neutral-500 max-w-lg mx-auto">
            "The journey itself is the true destination."
          </div>
          
          <SocialButtons />
          
          <div className="mt-12 flex flex-col sm:flex-row gap-4 items-center justify-center">
            <a 
              href="#projects" 
              className="px-7 py-3 rounded-md bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
            >
              View Work
            </a>
            <a 
              href="mailto:vimworks.ai@gmail.com"
              className="px-7 py-3 rounded-md border border-neutral-700 text-white text-sm font-medium hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        {/* About Section */}
        <section id="about" className="py-16 md:py-24 border-t border-neutral-800/50">
          <h2 className="text-2xl font-semibold mb-8 text-white">About Me</h2>
          <div className="space-y-6 text-neutral-400 leading-relaxed text-base">
            <p>
              I'm a second-year CSE (AI & ML) student at VELS University, Chennai. I believe in transparency and consistent effort, documenting my entire learning journey in public.
            </p>
            <p>
              Growing up, I was heavily influenced by the philosophy that effort compounds—shaped by thinkers like Jim Rohn, Naval Ravikant, and Steve Jobs. Four years in a strict hostel environment taught me to work in solitude and trust the process.
            </p>
            <p>
              My goal? To build something that outlasts a resume line. I'm targeting the job market with a specific edge: mastery of skills that actually matter, built through daily, disciplined, public work.
            </p>
          </div>
        </section>

        {/* Currently Doing Section */}
        <section id="currently" className="py-16 md:py-24 border-t border-neutral-800/50">
          <h2 className="text-2xl font-semibold mb-8 text-white">Currently Doing</h2>
          <div className="grid gap-4">
            
            {/* DSA Journey Link */}
            <a href="https://github.com/codebyvimal/dsa-journey" target="_blank" rel="noopener noreferrer" className="group p-5 rounded-xl bg-neutral-900/40 border border-neutral-800 flex items-start gap-4 hover:bg-neutral-900 hover:border-neutral-700 transition-all cursor-pointer">
              <div className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-neutral-300 group-hover:text-white transition-colors text-base">Running a 16-week public DSA mastery plan (Abdul Bari's course + LeetCode)</p>
                <div className="text-blue-400 text-sm mt-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                  View Repository <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </div>
              </div>
            </a>

            {/* C/C++ */}
            <div className="p-5 rounded-xl bg-neutral-900/40 border border-neutral-800 flex items-start gap-4">
              <div className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
              <p className="text-neutral-300 text-base">Learning C/C++ alongside DSA to strengthen low-level fundamentals</p>
            </div>

            {/* Kaggriculture Link */}
            <a href="https://github.com/codebyvimal/kaggriculture" target="_blank" rel="noopener noreferrer" className="group p-5 rounded-xl bg-neutral-900/40 border border-neutral-800 flex items-start gap-4 hover:bg-neutral-900 hover:border-neutral-700 transition-all cursor-pointer">
              <div className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-neutral-300 group-hover:text-white transition-colors text-base">Competing in Kaggriculture (Kaggle agent competition)</p>
                <div className="text-blue-400 text-sm mt-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                  View Repository <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </div>
              </div>
            </a>
            
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-16 md:py-24 border-t border-neutral-800/50 relative">
          <h2 className="text-2xl font-semibold mb-8 text-white relative z-10">Tech Arsenal</h2>
          <div className="relative flex w-full flex-col items-center justify-center overflow-hidden z-10">
            <MarqueeDemo />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-black"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-black"></div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-16 md:py-24 border-t border-neutral-800/50">
          <h2 className="text-2xl font-semibold mb-8 text-white">Featured Projects</h2>
          <div className="flex flex-col gap-4">
            
            {/* Project 1 */}
            <div className="p-6 rounded-xl bg-neutral-900/40 border border-neutral-800 flex flex-col">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-medium text-white">Deep Work Tracker</h3>
                  <span className="px-2 py-0.5 text-xs font-medium bg-neutral-800 text-neutral-300 rounded-md border border-neutral-700">
                    Done
                  </span>
                </div>
              </div>
              <p className="text-neutral-400 mb-5 text-base flex-1">
                A Python CLI tool to track focused work sessions — built as a final project for CS50P.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-auto">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-neutral-800/50 rounded text-xs text-neutral-400 border border-neutral-800">Python</span>
                  <span className="px-2 py-1 bg-neutral-800/50 rounded text-xs text-neutral-400 border border-neutral-800">CLI</span>
                </div>
                <a href="https://github.com/codebyvimal/CS50_Public_Learning/tree/main/Final%20Project" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors w-fit">
                  View Source <svg className="ml-1.5 w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="p-6 rounded-xl bg-neutral-900/40 border border-neutral-800 flex flex-col">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-medium text-white">Project W</h3>
                  <span className="px-2 py-0.5 text-xs font-medium bg-neutral-800 text-neutral-400 rounded-md border border-neutral-700">
                    Building...
                  </span>
                </div>
              </div>
              <p className="text-neutral-400 mb-5 text-base flex-1">
                An AI-driven task and quest recommender — "Duolingo, but for real life."
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-auto">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-neutral-800/50 rounded text-xs text-neutral-400 border border-neutral-800">AI Agents</span>
                  <span className="px-2 py-1 bg-neutral-800/50 rounded text-xs text-neutral-400 border border-neutral-800">Python</span>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="p-6 rounded-xl bg-neutral-900/40 border border-neutral-800 flex flex-col">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-medium text-white">Git Clone</h3>
                  <span className="px-2 py-0.5 text-xs font-medium bg-neutral-800 text-neutral-400 rounded-md border border-neutral-700">
                    Building...
                  </span>
                </div>
              </div>
              <p className="text-neutral-400 mb-5 text-base flex-1">
                A small Git clone built from scratch in C/C++ to prove low-level fundamentals.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-auto">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-neutral-800/50 rounded text-xs text-neutral-400 border border-neutral-800">C</span>
                  <span className="px-2 py-1 bg-neutral-800/50 rounded text-xs text-neutral-400 border border-neutral-800">C++</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="py-16 md:py-24 border-t border-neutral-800/50">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-semibold mb-8 text-white">Education</h2>
              <div className="relative pl-6 border-l border-neutral-800 space-y-10">
                <div className="relative">
                  <div className="absolute -left-[29px] top-1.5 w-2 h-2 rounded-full bg-blue-500" />
                  <h3 className="text-lg font-medium text-white">B.Tech, CSE (AI & ML)</h3>
                  <p className="text-neutral-400 mt-1 text-sm">VELS University (VISTAS)</p>
                  <p className="text-neutral-500 text-xs mt-1.5 font-mono">Aug 2025 – Jun 2029</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-8 text-white">Experience</h2>
              <div className="relative pl-6 border-l border-neutral-800 space-y-10">
                <div className="relative">
                  <div className="absolute -left-[29px] top-1.5 w-2 h-2 rounded-full bg-neutral-500" />
                  <h3 className="text-lg font-medium text-white">Blog Writing Intern</h3>
                  <p className="text-neutral-400 mt-1 text-sm">Track My Academy (TMA) · Hybrid</p>
                  <p className="text-neutral-500 text-xs mt-1.5 font-mono mb-2">Jan 2026 – Apr 2026</p>
                  <p className="text-neutral-400 text-sm">First real exposure to a startup environment.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="py-16 md:py-24 border-t border-neutral-800/50">
          <h2 className="text-2xl font-semibold mb-8 text-white">Certifications</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            
            <a href="https://www.kaggle.com/certification/badges/codebyvimal/108" target="_blank" rel="noopener noreferrer" className="group p-5 rounded-xl bg-neutral-900/40 border border-neutral-800 flex flex-col gap-3 hover:bg-neutral-900 hover:border-neutral-700 transition-all">
              <div className="flex-1">
                <h3 className="text-base font-medium text-white mb-1">5-Day AI Agents: Intensive Vibe Coding Course</h3>
                <p className="text-neutral-500 text-sm">Kaggle × Google (Google ADK)</p>
              </div>
              <div className="mt-2 flex items-center gap-1.5 text-blue-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                View Credential <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </div>
            </a>
            
            <a href="https://certificates.cs50.io/ec102ab1-9e14-4fa7-a745-4b0ac7a7785f.pdf?size=letter" target="_blank" rel="noopener noreferrer" className="group p-5 rounded-xl bg-neutral-900/40 border border-neutral-800 flex flex-col gap-3 hover:bg-neutral-900 hover:border-neutral-700 transition-all">
              <div className="flex-1">
                <h3 className="text-base font-medium text-white mb-1">CS50's Introduction to Programming with Python (CS50P)</h3>
                <p className="text-neutral-500 text-sm">Harvard University</p>
              </div>
              <div className="mt-2 flex items-center gap-1.5 text-blue-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                View Credential <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </div>
            </a>

          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-neutral-800/50 py-10 mt-10">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 flex flex-col items-center justify-center text-center">
          <p className="text-neutral-500 mb-4 text-sm max-w-md">
            "The journey itself is the true destination."
          </p>
          <div className="w-8 h-[1px] bg-neutral-800 mb-5"></div>
          <p className="text-neutral-600 text-xs">
            © {new Date().getFullYear()} Vimal Prasath. Built with Next.js & Tailwind.
          </p>
        </div>
      </footer>
    </main>
  );
}
