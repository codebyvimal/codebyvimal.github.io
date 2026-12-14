import Image from 'next/image';
import { Lock } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Project.css';

interface ProjectProps {
  banner: string;
  name: string;
  desc: string;
  tech: readonly string[];
  github: string;
  isPrivate?: boolean;
  statusLabel?: string;
}

export default function ProjectCard({
  banner,
  name,
  desc,
  tech,
  github,
  isPrivate = false,
  statusLabel,
}: ProjectProps) {
  return (
    <article className="project-card">
      <div className="banner">
        <Image width={760} height={420} src={banner} alt={name + " preview"} loading="lazy" decoding="async" />
        {(isPrivate || statusLabel) && (
          <span className="sponsor-badge private-badge" title="Private repository · Under active development">
            <Lock size={10} className="sponsor-icon" aria-hidden="true" />
            <span className="sponsor-text">{statusLabel ?? 'Private · Building'}</span>
          </span>
        )}
      </div>
      <div className="project-details">
        <div className="project-header-row">
          <h3 className="project-name">
            {name}
            {isPrivate && (
              <span className="project-private-tag" title="Private repository · Under development">
                <Lock size={12} aria-hidden="true" />
              </span>
            )}
          </h3>
          <div className="project-link-icons">
            <a
              className="project-pill"
              href={github}
              aria-label={isPrivate ? `${name} private repository on GitHub` : `${name} on GitHub`}
              title={isPrivate ? 'Private repo · Currently building' : undefined}
              target="_blank"
              rel="noopener noreferrer"
            >
              {isPrivate && <Lock size={11} aria-hidden="true" />}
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
