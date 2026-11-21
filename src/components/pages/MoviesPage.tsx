import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SegmentedControl from '@/components/SegmentedControl';
import { Image } from '@/components/ui/image';

type Movie = {
  id: string;
  title: string;
  director?: string;
  year: number;
  rating: number; // 0-10
  genres: string[];
  posterUrl: string;
  review: string;
  link?: string;
};

type SortKey = 'year' | 'rating';
type SortDir = 'desc' | 'asc';

const movies: Movie[] = [
  {
    id: 'inception',
    title: 'Inception',
    director: 'Christopher Nolan',
    year: 2010,
    rating: 9.0,
    genres: ['Sci-Fi', 'Thriller'],
    posterUrl:
      'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg',
    review: 'Review coming soon.',
    link: 'https://www.imdb.com/title/tt1375666/',
  },
  {
    id: 'scarface',
    title: 'Scarface',
    director: 'Brian De Palma',
    year: 1983,
    rating: 8.3,
    genres: ['Crime', 'Drama'],
    posterUrl:
      'https://m.media-amazon.com/images/I/61luAu5kqTL._AC_UF894,1000_QL80_.jpg',
    review: 'Review coming soon.',
    link: 'https://www.imdb.com/title/tt0086250/',
  },
  {
    id: 'pulp-fiction',
    title: 'Pulp Fiction',
    director: 'Quentin Tarantino',
    year: 1994,
    rating: 9.0,
    genres: ['Crime', 'Drama'],
    posterUrl: 'https://m.media-amazon.com/images/I/71c05lTE03L._AC_SL1200_.jpg',
    review: 'Review coming soon.',
    link: 'https://www.imdb.com/title/tt0110912/',
  },
];

export default function MoviesPage() {
  const [sortKey, setSortKey] = useState<SortKey>('rating');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [genre, setGenre] = useState<string>('All');
  const [openId, setOpenId] = useState<string | null>(movies[0]?.id ?? null);

  const allGenres = useMemo(() => {
    const set = new Set<string>();
    movies.forEach((m) => m.genres.forEach((g) => set.add(g)));
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, []);

  const filteredSorted = useMemo(() => {
    const list = movies.filter((m) => genre === 'All' || m.genres.includes(genre));
    return [...list].sort((a, b) => {
      const av = sortKey === 'year' ? a.year : a.rating;
      const bv = sortKey === 'year' ? b.year : b.rating;
      return sortDir === 'asc' ? av - bv : bv - av;
    });
  }, [genre, sortKey, sortDir]);

  const activeMovie = useMemo(
    () => filteredSorted.find((m) => m.id === openId) ?? filteredSorted[0] ?? null,
    [filteredSorted, openId]
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="mx-auto w-full max-w-site px-4 pb-16 pt-32 md:px-8">
          <h1 className="font-serif text-2xl font-light text-foreground md:text-3xl">Movies</h1>
          <p className="mt-6 max-w-2xl font-sans text-lg text-muted">
            Films I've rated and revisited — the good, the bad, and the rewatched.
          </p>

          <div className="mt-12 flex flex-wrap items-end gap-x-8 gap-y-6">
            <SegmentedControl
              id="movies-genre"
              label="Genre"
              value={genre}
              onChange={setGenre}
              options={allGenres.map((g) => ({ value: g, label: g }))}
            />
            <SegmentedControl
              id="movies-sort"
              label="Sort by"
              value={sortKey}
              onChange={setSortKey}
              options={[
                { value: 'rating', label: 'Rating' },
                { value: 'year', label: 'Year' },
              ]}
            />
            <SegmentedControl
              id="movies-dir"
              label="Order"
              value={sortDir}
              onChange={setSortDir}
              options={[
                { value: 'desc', label: sortKey === 'rating' ? 'High → Low' : 'New → Old' },
                { value: 'asc', label: sortKey === 'rating' ? 'Low → High' : 'Old → New' },
              ]}
            />
            <p className="font-sans text-sm tabular-nums text-muted md:ml-auto">
              {filteredSorted.length} films
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-site px-4 pb-24 md:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Poster wall */}
            <motion.ul layout className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:col-span-7">
              {filteredSorted.map((m) => {
                const isActive = m.id === activeMovie?.id;
                return (
                  <motion.li key={m.id} layout transition={{ duration: 0.2, ease: 'easeOut' }}>
                    <button
                      onClick={() => setOpenId(m.id)}
                      aria-pressed={isActive}
                      aria-label={`Show review for ${m.title}`}
                      className="group block w-full text-left transition-transform duration-200 active:scale-[0.98]"
                    >
                      <Image
                        src={m.posterUrl}
                        alt={`${m.title} poster`}
                        frameClassName={`aspect-[2/3] w-full rounded-md outline outline-2 outline-offset-4 transition-[outline-color] duration-200 ${
                          isActive ? 'outline-accent' : 'outline-transparent'
                        }`}
                        className="h-full w-full object-cover"
                      />
                      <span
                        className={`mt-3 block font-serif text-lg transition-colors duration-200 ${
                          isActive ? 'text-accent' : 'text-foreground group-hover:text-accent'
                        }`}
                      >
                        {m.title}
                      </span>
                      <span className="block font-sans text-sm tabular-nums text-muted">
                        {m.year} · {m.rating.toFixed(1)} / 10
                      </span>
                    </button>
                  </motion.li>
                );
              })}
            </motion.ul>

            {/* Review panel */}
            <div className="lg:sticky lg:top-24 lg:col-span-5">
              {activeMovie ? (
                <motion.div
                  key={activeMovie.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-lg bg-surface p-8"
                >
                  <p className="font-sans text-sm tabular-nums text-muted">
                    {activeMovie.year}
                    {activeMovie.director ? ` · ${activeMovie.director}` : ''}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-light text-foreground">
                    {activeMovie.title}
                  </h2>

                  <div className="mt-6 flex items-center gap-4">
                    <div
                      className="h-1 flex-1 overflow-hidden rounded-full bg-background"
                      role="meter"
                      aria-valuemin={0}
                      aria-valuemax={10}
                      aria-valuenow={activeMovie.rating}
                      aria-label="Rating"
                    >
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: `${activeMovie.rating * 10}%` }}
                      />
                    </div>
                    <span className="shrink-0 font-sans text-lg tabular-nums text-foreground">
                      {activeMovie.rating.toFixed(1)}
                      <span className="text-sm text-muted"> / 10</span>
                    </span>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {activeMovie.genres.map((g) => (
                      <li key={g} className="chip !bg-background">
                        {g}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-8 font-sans text-lg text-muted">{activeMovie.review}</p>

                  {activeMovie.link && (
                    <a href={activeMovie.link} target="_blank" rel="noreferrer" className="link mt-8">
                      Full credits
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </motion.div>
              ) : (
                <p className="rounded-lg bg-surface p-8 font-sans text-base text-muted">
                  No films match that filter.
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
