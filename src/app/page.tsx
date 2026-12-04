import { ArrowRight, ArrowUp, ArrowUpRight, Grid2X2, Mail, Terminal, Timer } from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";
import { email, github, projects } from "@/lib/data";

const projectIcons = { terminal: Terminal, grid: Grid2X2, timer: Timer };

export default function Home() {
  return (
    <div className="shell" id="top">
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <a className="wordmark" href="#top"><Terminal size={17} />codebyvimal</a>
        <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      </header>
      <main id="main">
        <div className="landscape" aria-hidden="true" />
        <section className="intro" aria-labelledby="name">
          <p className="kicker">Software portfolio</p>
          <h1 id="name">Vimal Prasath<span>.</span></h1>
          <p className="lead">I build tools for the way I study, work, and use Linux. I share the code as I learn.</p>
          <div className="actions">
            <a className="key" href={github}><IconBrandGithub size={16} />GitHub<ArrowUpRight size={13} /></a>
            <a className="key" href={'mailto:' + email}><Mail size={15} />Email me</a>
          </div>
        </section>
        <section id="work">
          <div className="heading"><h2>Selected work</h2><a className="small-link" href={github + '?tab=repositories'}>All repos <ArrowRight size={14} /></a></div>
          <div className="projects">
            {projects.map(project => {
              const Icon = projectIcons[project.icon];
              return (
                <a className="project" href={project.url} key={project.title}>
                  <span className="tile"><Icon size={21} strokeWidth={1.5} /></span>
                  <div><h3>{project.title}</h3><p>{project.summary}</p></div>
                  <span className="medium">{project.medium}</span><ArrowUpRight className="arrow" size={17} />
                </a>
              );
            })}
          </div>
        </section>
        <section id="about">
          <div className="heading"><h2>About me</h2></div>
          <p>I like projects that start with a small annoyance. Wanting to earn my gaming time turned into a desktop plugin. Keeping track of focused work became a Python project.</p>
          <p>My background is in computer science, with an interest in AI and machine learning. I also spent a semester writing for Track My Academy.</p>
        </section>
        <footer id="contact"><div><h2>Get in touch</h2><a className="email" href={'mailto:' + email}>{email} <ArrowUpRight size={16} /></a></div>
          <a className="key top" href="#top" aria-label="Back to top"><ArrowUp size={16} /></a>
        </footer>
      </main>
    </div>
  );
}
