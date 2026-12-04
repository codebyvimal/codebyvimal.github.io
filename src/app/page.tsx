import Image from "next/image";
import { ArrowRight, ArrowUp, ArrowUpRight, BookOpen, ChevronDown, Mail, Medal } from "lucide-react";
import { IconBrandGithub, IconBrandLeetcode, IconBrandLinkedin, IconBrandX } from "@tabler/icons-react";
import SkillsRibbon from "@/components/skills-ribbon";
import { email, github, projects } from "@/lib/data";

const contacts = [
  { name: "Email me", href: "mailto:" + email, Icon: Mail },
  { name: "GitHub", href: github, Icon: IconBrandGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/codebyvimal", Icon: IconBrandLinkedin },
  { name: "X", href: "https://x.com/codebyvimal", Icon: IconBrandX },
  { name: "LeetCode", href: "https://leetcode.com/u/code_by_vimal/", Icon: IconBrandLeetcode },
];
const milestones = [
  { title: "CS50’s Introduction to Programming with Python", issuer: "Harvard University", Icon: BookOpen,
    url: "https://certificates.cs50.io/ec102ab1-9e14-4fa7-a745-4b0ac7a7785f.pdf?size=letter" },
  { title: "5-Day AI Agents course", issuer: "Google × Kaggle", Icon: Medal,
    url: "https://www.kaggle.com/certification/badges/codebyvimal/108" },
];

export default function Home() {
  return (
    <div className="shell" id="top">
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <a className="wordmark" href="#top"><span className="seal" aria-hidden="true">vp</span>codebyvimal</a>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#work">Work</a><a href="#contact">Contact</a></nav>
      </header>
      <main id="main">
        <section className="hero" id="about" aria-labelledby="name">
          <div className="wallpaper" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow">Builder &amp; AI learner</p>
            <h1 id="name">Vimal<br /><i>Prasath.</i></h1>
            <p className="signature">@codebyvimal</p>
          </div>
        </section>
        <div className="intro">
          <h2>A builder first.</h2>
          <p>Solitude, discipline, and a stubborn need to understand how things work got me here. These days I’m learning AI by building with it. Data structures and algorithms are my side quest.</p>
          <div className="actions">{contacts.map(({ name, href, Icon }) => (
            <a className="key" key={name} href={href}><Icon size={15} />{name}</a>
          ))}</div>
        </div>
        <SkillsRibbon />
        <section id="work">
          <div className="section-head"><h2>Selected projects</h2><a className="small-link" href={github + '?tab=repositories'}>All repos <ArrowRight size={14} /></a></div>
          <div className="projects">{projects.map(project => (
            <a className="project" href={project.url} key={project.title}>
              <div className="cover"><Image src={project.cover} alt="" width={760} height={420} /></div>
              <div className="project-body"><span className="medium">{project.medium}</span>
                <h3>{project.title}</h3><p>{project.summary}</p>
                <span className="source"><IconBrandGithub size={15} />Source <ArrowUpRight size={14} /></span>
              </div>
            </a>
          ))}</div>
        </section>
        <section>
          <div className="section-head"><h2>Experience</h2></div>
          <details className="experience" open>
            <summary><Image src="/logos/TMA.png" alt="" width={48} height={48} />
              <span><strong>Track My Academy</strong><small>Blog writing intern</small></span>
              <span className="dates">Jan – Apr 2026</span><ChevronDown size={16} />
            </summary>
            <p>Writing for Track My Academy gave me my first look at how a startup works from the inside.</p>
          </details>
        </section>
        <section>
          <div className="section-head"><h2>Milestones</h2></div>
          {milestones.map(({ title, issuer, url, Icon }) => (
            <a className="milestone" href={url} key={title}><Icon size={20} /><span><strong>{title}</strong><small>{issuer}</small></span><ArrowUpRight size={16} /></a>
          ))}
        </section>
        <footer id="contact"><div><h2>Get in touch</h2><a className="email" href={'mailto:' + email}>{email} <ArrowUpRight size={15} /></a></div>
          <a className="key" href="#top" aria-label="Back to top"><ArrowUp size={16} /></a>
        </footer>
      </main>
    </div>
  );
}
