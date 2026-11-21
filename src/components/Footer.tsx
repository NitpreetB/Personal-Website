import { Link } from 'react-router-dom';
import { site } from '@/data/site';
import CopyEmail from '@/components/CopyEmail';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-surface">
      <div className="mx-auto max-w-site px-4 pb-12 pt-24 md:px-8">
        <h2 className="font-serif text-2xl text-foreground md:text-3xl">
          Get in touch
        </h2>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <a href={`mailto:${site.email}`} className="btn-primary">
            Email me
          </a>
          <CopyEmail />
        </div>

        <div className="mt-24 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="font-sans text-sm text-muted">
            © <span className="tabular-nums">{currentYear}</span> {site.name}
          </p>

          <div className="flex flex-wrap gap-x-8 gap-y-3 font-sans text-sm">
            <Link to="/projects" className="text-muted transition-colors duration-200 hover:text-accent">
              Projects
            </Link>
            <Link to="/work" className="text-muted transition-colors duration-200 hover:text-accent">
              Experience
            </Link>
            <Link to="/story" className="text-muted transition-colors duration-200 hover:text-accent">
              Story
            </Link>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors duration-200 hover:text-accent">
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors duration-200 hover:text-accent">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
