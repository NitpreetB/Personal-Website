import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { site } from '@/data/site';

const menuGroups: { label: string; links: { label: string; path: string }[] }[] = [
  {
    label: 'Work',
    links: [
      { label: 'RouteGrade', path: '/routegrade' },
      { label: 'Projects', path: '/projects' },
      { label: 'Experience', path: '/work' },
      { label: 'Education', path: '/education' },
    ],
  },
  {
    label: 'Personal',
    links: [
      { label: 'My story', path: '/story' },
      { label: 'Travel', path: '/travel' },
    ],
  },
  {
    label: 'Reviews',
    links: [
      { label: 'Music', path: '/music' },
      { label: 'Movies', path: '/movies' },
    ],
  },
];

const quickLinks = [
  { label: 'RouteGrade', path: '/routegrade' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/work' },
  { label: 'Story', path: '/story' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the overlay on navigation and lock body scroll while open
  useEffect(() => setIsOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-colors duration-200 ${
          isScrolled || isOpen ? 'bg-background' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-site items-center justify-between px-4 py-4 md:px-8">
          <Link
            to="/"
            className="font-serif text-xl text-foreground transition-colors duration-200 hover:text-accent"
          >
            Nitpreet Bamra
          </Link>

          <div className="flex items-center gap-8">
            <div className="hidden items-center gap-8 md:flex">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-sans text-sm transition-colors duration-200 ${
                    location.pathname.startsWith(link.path)
                      ? 'text-accent'
                      : 'text-muted hover:text-foreground'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <button
              onClick={() => setIsOpen((v) => !v)}
              className="flex items-center gap-2 rounded-md bg-surface px-3 py-2 font-sans text-sm text-foreground transition-transform duration-200 active:scale-[0.97]"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span className="hidden sm:inline">{isOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-background"
          >
            <div className="mx-auto flex min-h-full max-w-site flex-col justify-between gap-16 px-4 pb-16 pt-32 md:px-8">
              <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
                {menuGroups.map((group) => (
                  <div key={group.label}>
                    <p className="eyebrow mb-4">{group.label}</p>
                    <ul className="space-y-2">
                      {group.links.map((link) => (
                        <li key={link.path}>
                          <Link
                            to={link.path}
                            className={`font-serif text-2xl transition-colors duration-200 lg:text-3xl ${
                              location.pathname === link.path
                                ? 'text-accent'
                                : 'text-foreground hover:text-accent'
                            }`}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <p className="font-sans text-sm text-muted">{site.location}</p>
                <div className="flex items-center gap-6 font-sans text-sm">
                  <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors duration-200 hover:text-accent">
                    GitHub
                  </a>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors duration-200 hover:text-accent">
                    LinkedIn
                  </a>
                  <a href={`mailto:${site.email}`} className="text-muted transition-colors duration-200 hover:text-accent">
                    {site.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
