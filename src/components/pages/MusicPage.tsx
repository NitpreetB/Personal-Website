import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SegmentedControl from '@/components/SegmentedControl';

type Album = {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  primaryColor: string;
  releaseDate: string; // YYYY-MM-DD
  rating: number; // 0-10
  review: string;
  link?: string;
};

type SortKey = 'releaseDate' | 'rating';
type SortDir = 'desc' | 'asc';

const albums: Album[] = [
  {
    id: 'after-hours',
    title: 'After Hours',
    artist: 'The Weeknd',
    coverUrl:
      'https://preview.redd.it/yn81w7k64vh41.jpg?width=1080&crop=smart&auto=webp&s=86eb7af0663416adb8d62ad7024fd21907c85fda',
    primaryColor: '#B71C1C',
    releaseDate: '2020-03-20',
    rating: 8.6,
    review: 'Review coming soon',
    link: 'https://open.spotify.com/',
  },
  {
    id: 'mns',
    title: 'Midnight Sun',
    artist: 'Zara Larsson',
    coverUrl:
      'https://shop.sonymusic.ca/cdn/shop/files/Zara_Larsson_Midnight_Sun_1500x1500_Cover.webp?v=1749065603&width=823',
    primaryColor: '#015290',
    releaseDate: '2025-09-25',
    rating: 7,
    review: 'Review coming soon.',
    link: 'https://open.spotify.com/',
  },
  {
    id: 'sctw',
    title: 'So Close To What',
    artist: 'Tate McRae',
    coverUrl:
      'https://m.media-amazon.com/images/I/81R1bBXjfZL._US972_BO54,255,255,255_FMjpg_QL100_.jpg',
    primaryColor: '#b89776',
    releaseDate: '2025-02-21',
    rating: 7.5,
    review: 'Review coming soon.',
    link: 'https://open.spotify.com/',
  },
  {
    id: 'p4',
    title: 'PARTYNEXTDOOR 4 (P4)',
    artist: 'PARTYNEXTDOOR',
    coverUrl:
      'https://t2.genius.com/unsafe/881x0/https%3A%2F%2Fimages.genius.com%2F49fcbb2677486891d6b5a2f7e5f00f66.1000x1000x1.png',
    primaryColor: '#523d65',
    releaseDate: '2024-04-26',
    rating: 10,
    review: 'R&B classic',
    link: 'https://open.spotify.com/',
  },
  {
    id: 'sincerly',
    title: 'Sincerely,',
    artist: 'Kali Uchis',
    coverUrl:
      'https://t2.genius.com/unsafe/881x0/https%3A%2F%2Fimages.genius.com%2F8642dc3f58c90b87c6d0a908cebaa723.1000x1000x1.png',
    primaryColor: '#b35a60',
    releaseDate: '2025-05-09',
    rating: 8.1,
    review: 'I really made the album that i needed to heal myself',
    link: 'https://open.spotify.com/',
  },
  {
    id: 'Hss',
    title: 'HEARTS SOLD SEPARATELY',
    artist: 'Mariah the Scientist',
    coverUrl:
      'https://t2.genius.com/unsafe/881x0/https%3A%2F%2Fimages.genius.com%2F95d77506e0dbb7bb0c384174dd834ea8.1000x1000x1.png',
    primaryColor: '#cb8798',
    releaseDate: '2025-08-22',
    rating: 6.5,
    review: 'This is a warning: Your time is up',
    link: 'https://open.spotify.com/',
  },
  {
    id: 'TBWPTH',
    title: 'The Boy Who Played the Harp',
    artist: 'Dave',
    coverUrl:
      'https://t2.genius.com/unsafe/881x0/https%3A%2F%2Fimages.genius.com%2F1587028290f87090ed228ed739522844.1000x1000x1.png',
    primaryColor: '#ada25f',
    releaseDate: '2025-10-24',
    rating: 7.5,
    review: "This is God's plan, he said it to me",
    link: 'https://open.spotify.com/',
  },
  {
    id: 'SD',
    title: 'Split Decision',
    artist: 'Dave & Central Cee',
    coverUrl:
      'https://t2.genius.com/unsafe/881x0/https%3A%2F%2Fimages.genius.com%2Fead251f5ac0af2956c25a6e935e0aaf3.1000x1000x1.png',
    primaryColor: '#ae2627',
    releaseDate: '2023-06-05',
    rating: 10,
    review: 'Forces from the UK',
    link: 'https://open.spotify.com/',
  },
];

function formatDate(dateStr: string) {
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/** Vinyl record that peeks out from behind the album cover and slides further out on hover. */
function Vinyl({ color }: { color: string }) {
  return (
    <div
      aria-hidden
      className="absolute inset-[6%] rounded-full"
      style={{
        background:
          'repeating-radial-gradient(circle at 50% 50%, var(--color-bg) 0px, var(--color-bg) 2px, var(--color-surface) 3px, var(--color-bg) 5px)',
      }}
    >
      {/* label: the album's own colour is part of the illustration */}
      <div className="absolute inset-[36%] rounded-full" style={{ backgroundColor: color }} />
      <div className="absolute inset-[47%] rounded-full bg-background" />
    </div>
  );
}

function AlbumSection({ album, index }: { album: Album; index: number }) {
  const isLeft = index % 2 === 0;

  return (
    <motion.article layout transition={{ duration: 0.2, ease: 'easeOut' }} className="w-full">
      <div className="mx-auto max-w-site px-4 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Cover + vinyl */}
          <div className={`lg:col-span-5 ${isLeft ? 'lg:order-1' : 'lg:order-2 lg:col-start-8'}`}>
            <div className="group relative">
              <div
                className={`absolute bottom-0 top-0 aspect-square transition-transform duration-200 ease-out ${
                  isLeft
                    ? 'left-0 translate-x-[22%] group-hover:translate-x-[38%]'
                    : 'right-0 -translate-x-[22%] group-hover:-translate-x-[38%]'
                }`}
              >
                <Vinyl color={album.primaryColor} />
              </div>

              <div className={`relative w-[82%] ${isLeft ? '' : 'ml-auto'}`}>
                <Image
                  src={album.coverUrl}
                  alt={`${album.title} by ${album.artist}, album cover`}
                  frameClassName="aspect-square w-full rounded-md"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Text */}
          <div className={`lg:col-span-7 ${isLeft ? 'lg:order-2' : 'lg:order-1 lg:col-start-1'}`}>
            <time dateTime={album.releaseDate} className="font-sans text-sm text-muted">
              {formatDate(album.releaseDate)}
            </time>

            <h2 className="mt-2 font-serif text-2xl font-light text-foreground md:text-3xl">
              {album.title}
            </h2>
            <p className="mt-2 font-sans text-lg text-muted">{album.artist}</p>

            <div className="mt-8 flex max-w-md items-center gap-4">
              <div
                className="h-1 flex-1 overflow-hidden rounded-full bg-surface"
                role="meter"
                aria-valuemin={0}
                aria-valuemax={10}
                aria-valuenow={album.rating}
                aria-label="Rating"
              >
                <div className="h-full rounded-full bg-accent" style={{ width: `${album.rating * 10}%` }} />
              </div>
              <span className="shrink-0 font-sans text-lg tabular-nums text-foreground">
                {album.rating.toFixed(1)}
                <span className="text-sm text-muted"> / 10</span>
              </span>
            </div>

            <p className="mt-8 max-w-xl font-sans text-lg text-muted">{album.review}</p>

            {album.link && (
              <a href={album.link} target="_blank" rel="noreferrer" className="link mt-8">
                Listen
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function MusicPage() {
  const [sortKey, setSortKey] = useState<SortKey>('releaseDate');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const sortedAlbums = useMemo(() => {
    const copy = [...albums];
    copy.sort((a, b) => {
      const av = sortKey === 'releaseDate' ? new Date(a.releaseDate).getTime() : a.rating;
      const bv = sortKey === 'releaseDate' ? new Date(b.releaseDate).getTime() : b.rating;
      return sortDir === 'asc' ? av - bv : bv - av;
    });
    return copy;
  }, [sortKey, sortDir]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="mx-auto w-full max-w-site px-4 pb-8 pt-32 md:px-8">
          <h1 className="font-serif text-2xl font-light text-foreground md:text-3xl">Music</h1>
          <p className="mt-6 max-w-2xl font-sans text-lg text-muted">
            Albums I've rated, revisited over time.
          </p>

          <div className="mt-12 flex flex-wrap items-end gap-x-8 gap-y-6">
            <SegmentedControl
              id="music-sort"
              label="Sort by"
              value={sortKey}
              onChange={setSortKey}
              options={[
                { value: 'releaseDate', label: 'Release' },
                { value: 'rating', label: 'Rating' },
              ]}
            />
            <SegmentedControl
              id="music-dir"
              label="Order"
              value={sortDir}
              onChange={setSortDir}
              options={[
                { value: 'desc', label: sortKey === 'rating' ? 'High → Low' : 'New → Old' },
                { value: 'asc', label: sortKey === 'rating' ? 'Low → High' : 'Old → New' },
              ]}
            />
            <p className="font-sans text-sm tabular-nums text-muted md:ml-auto">
              {sortedAlbums.length} albums
            </p>
          </div>
        </section>

        <section className="w-full">
          {sortedAlbums.map((album, idx) => (
            <AlbumSection key={album.id} album={album} index={idx} />
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}
