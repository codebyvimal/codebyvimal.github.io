import Image from "next/image";
import { ArrowUpRight, BookOpen, Clock3, Mail, MapPin, Medal, Sparkles, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { email, github, projects } from "@/lib/data";
import { socialLinks } from "@/lib/social-links";
import SectionTitle from "@/components/manixh/SectionTitle";
import SkillsRibbon from "@/components/skills-ribbon";
import Experience from "@/components/manixh/Experience";
import Calendar from "@/components/manixh/Calendar";
import ProjectCard from "@/components/manixh/ProjectCard";
import ContactMe from "@/components/manixh/ContactMe";
import Clock from "@/components/manixh/Clock";

const milestones = [
  { title: "CS50’s Introduction to Programming with Python", issuer: "Harvard University", Icon: BookOpen,
    url: "https://certificates.cs50.io/ec102ab1-9e14-4fa7-a745-4b0ac7a7785f.pdf?size=letter" },
  { title: "5-Day AI Agents course", issuer: "Google × Kaggle", Icon: Medal,
    url: "https://www.kaggle.com/certification/badges/codebyvimal/108" },
];

export default function Home() {
  return <div id="top">
    <a className="skip" href="#main">Skip to content</a>
    <header className="navbar"><nav className="navbar-inner" aria-label="Main navigation">
      <div className="navbar-links">{[['Home','#top'], ['Projects','#projects'], ['Experience','#experience'], ['Contact','#contact']].map(([name,url]) =>
        <a className="navbar-link" key={name} href={url}>{name}</a>)}</div>
      <a className="navbar-star" href={github} aria-label="Open-source projects on GitHub"><Star size={13} fill="#f5bc47" /><span>Open-source</span></a>
    </nav></header>
    <main id="main">
      <section className="hero-section">
        <div className="profile-banner" aria-hidden="true" />
        <div className="hero-section-profile">
          <div className="hero-section-avatar-wrapper"><div className="hero-section-avatar">
            <Image src="/musashi.png" alt="Vimal’s Musashi profile picture" width={132} height={132} priority />
          </div></div>
          <div className="hero-section-profile-info"><div className="hero-section-profile-main">
            <h1 className="hero-section-profile-name">Vimal Prasath <Sparkles size={17} className="spark" /></h1>
            <a className="hero-section-profile-username" href={github}>@codebyvimal</a>
            <strong className="hero-section-profile-status-row">Building with AI.</strong>
            <div className="hero-section-profile-meta-row"><MapPin size={12} /> India <span className="hero-section-profile-dot">·</span><Clock3 size={12} /><Clock /></div>
          </div></div>
        </div>
        <div className="container about-me">
          <ul className="about-bio">
            <li>I’m a <strong>builder first.</strong> I learn by taking things apart and making my own.</li>
            <li>Solitude, discipline, and a stubborn need to understand <strong>how things work</strong> got me here.</li>
            <li>These days I’m <strong>learning AI by building with it.</strong> DSA is my side quest.</li>
          </ul>
          <div className="hero-divider" />
          <div className="community-links">{[
            { name:'Vimal Prasath', note:'@codebyvimal', action:'Follow', url:'https://x.com/codebyvimal', Icon: FaXTwitter },
            { name:'GitHub', note:'Projects & source code', action:'Explore', url:github, Icon: FaGithub },
          ].map(({ name,note,action,url,Icon }) => <a href={url} className="twitter-card" key={url}>
            <span className="twitter-card-left"><Icon /></span><span className="twitter-card-middle"><strong className="twitter-name">{name}</strong><span className="twitter-handle">{note}</span></span><span className="twitter-follow-btn">{action}</span>
          </a>)}</div>
          <div className="contact-me"><a className="contact-btn" href={'mailto:' + email}><Mail size={14} />Email Me</a><span aria-hidden="true">|</span>
            {socialLinks.filter(link => link.name !== 'Email').map(link => <a className="contact-link-btn icon-btn" href={link.url} key={link.name} aria-label={link.name} data-tip={link.name}>{link.icon}</a>)}
          </div>
        </div>
      </section>
      <SkillsRibbon />
      <section className="experience-section" id="experience"><SectionTitle>Work Experience</SectionTitle><Experience /><Calendar /></section>
      <section className="project-section" id="projects"><SectionTitle>My Projects</SectionTitle>
        {projects.map(p => <ProjectCard key={p.title} banner={p.cover} name={p.title} github={p.url} tech={p.tech} desc={p.summary} />)}
      </section>
      <section className="container milestones"><SectionTitle>Milestones</SectionTitle>
        {milestones.map(({title, issuer, Icon, url}) => <a className="milestone" key={url} href={url}><Icon size={17} /><span>{title}<small>{issuer}</small></span><ArrowUpRight size={14} /></a>)}
      </section>
      <ContactMe />
    </main>
    <footer className="footer"><div className="footer-content">
      <p className="footer-quote">“The journey itself is the true destination.”</p>
      <p className="footer-made">Built by Vimal Prasath ❤️</p>
      <div className="footer-bottom"><span className="footer-copyright">© {new Date().getUTCFullYear()} Vimal Prasath</span><span className="footer-visitors"><Clock /></span></div>
    </div></footer>
  </div>;
}
