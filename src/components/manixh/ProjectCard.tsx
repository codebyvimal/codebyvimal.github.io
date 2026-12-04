import Image from 'next/image';
import { FaGithub } from 'react-icons/fa';
import './Project.css';

interface ProjectProps {
  banner: string;
  name: string;
  desc: string;
  tech: readonly string[];
  github: string;
}

export default function ProjectCard({ banner, name, desc, tech, github }: ProjectProps) {
  return (
    <article className="project-card">
      <div className="banner">
        <Image width={760} height={420} src={banner} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="project-details">
        <div className="project-header-row">
          <h3 className="project-name">
            {name}
          </h3>
          <div className="project-link-icons">
            <a
              className="project-pill"
              href={github} aria-label={name + " on GitHub"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
              GitHub
            </a>
          </div>
        </div>
        <div className="project-desc">{desc}</div>
        <span className="project-tech-label">Technologies Used:</span>
        <div className="project-tech">
          {tech.map((t, idx) => (
            <span key={idx}>{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
