import Link from 'next/link';

interface SiteHeaderProps {
  active?: 'home' | 'blog';
}

export default function SiteHeader({ active = 'home' }: SiteHeaderProps) {
  const isHome = active === 'home';

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Main navigation">
        <div className="navbar-links">
          <Link
            className={`navbar-link${isHome ? ' navbar-link-active' : ''}`}
            href={isHome ? '#top' : '/'}
          >
            Home
          </Link>
          <Link className="navbar-link" href={isHome ? '#projects' : '/#projects'}>
            Projects
          </Link>
          <Link className="navbar-link" href={isHome ? '#experience' : '/#experience'}>
            Experience
          </Link>
          <Link
            className={`navbar-link${active === 'blog' ? ' navbar-link-active' : ''}`}
            href="/blog/"
            aria-current={active === 'blog' ? 'page' : undefined}
          >
            Blog
          </Link>
          <Link className="navbar-link" href={isHome ? '#contact' : '/#contact'}>
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
