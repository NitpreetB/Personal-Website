import { Camera } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';
import { trips, Trip, TripPhoto } from '@/data/trips';

/** One continuous page: every trip is a chapter with photos placed through the narrative. */

const sizeClasses = {
  small: 'max-w-md',
  medium: 'max-w-2xl',
  large: 'max-w-4xl',
};

function PhotoFrame({
  photo,
  size = 'medium',
}: {
  photo: TripPhoto;
  size?: keyof typeof sizeClasses;
}) {
  if (!photo.src) {
    // "Wanted" slot — describes the shot to drop into photo-inbox/
    return (
      <figure className={sizeClasses[size]}>
        <div className="flex min-h-[16rem] w-full flex-col items-center justify-center gap-4 rounded-md bg-surface p-8 text-center">
          <Camera className="h-4 w-4 text-muted" />
          <p className="max-w-xs font-sans text-sm text-muted">{photo.want}</p>
          <code className="font-mono text-xs text-muted">photo-inbox/{photo.file}</code>
        </div>
        <figcaption className="mt-3 font-sans text-sm text-muted">{photo.caption}</figcaption>
      </figure>
    );
  }

  return (
    <figure className={sizeClasses[size]}>
      <Image src={photo.src} alt={photo.caption} frameClassName="w-full rounded-md" className="h-auto w-full" />
      <figcaption className="mt-3 font-sans text-sm text-muted">{photo.caption}</figcaption>
    </figure>
  );
}

function Moment({ moment }: { moment: Trip['moments'][number] }) {
  return (
    <div className="max-w-3xl">
      <p className="font-sans text-sm tabular-nums text-muted">{moment.day}</p>
      <h3 className="mt-1 font-serif text-xl font-light text-foreground md:text-2xl">
        {moment.heading}
      </h3>
      <p className="mt-3 font-sans text-base text-muted md:text-lg">{moment.body}</p>
    </div>
  );
}

function TripChapter({ trip, index }: { trip: Trip; index: number }) {
  return (
    <section className="grid grid-cols-1 gap-12 md:grid-cols-12">
      {/* Sticky trip metadata */}
      <div className="md:col-span-3">
        <dl className="space-y-1 font-sans text-sm text-muted md:sticky md:top-24">
          <dt className="sr-only">Trip</dt>
          <dd className="tabular-nums">Trip {String(index + 1).padStart(2, '0')}</dd>
          <dt className="sr-only">Dates</dt>
          <dd className="font-serif text-lg tabular-nums text-foreground">{trip.dates}</dd>
          <dt className="sr-only">Location</dt>
          <dd>{trip.location}</dd>
          <dt className="sr-only">Coordinates</dt>
          <dd className="tabular-nums">{trip.coords}</dd>
          <dt className="sr-only">Duration</dt>
          <dd className="tabular-nums">{trip.duration}</dd>
        </dl>
      </div>

      <div className="space-y-16 md:col-span-9 lg:col-span-8">
        <div>
          <h2 className="font-serif text-2xl font-light tracking-tight text-foreground md:text-3xl">
            {trip.title}
          </h2>
          <p className="mt-6 max-w-3xl font-sans text-lg text-muted">{trip.intro}</p>
        </div>

        <PhotoFrame photo={trip.photos[0]} size="large" />
        <Moment moment={trip.moments[0]} />
        <div className="space-y-8">
          <PhotoFrame photo={trip.photos[1]} size="medium" />
          <PhotoFrame photo={trip.photos[2]} size="small" />
        </div>
        <Moment moment={trip.moments[1]} />
        <PhotoFrame photo={trip.photos[3]} size="medium" />

        {trip.gallery && (
          <div>
            <p className="eyebrow mb-4">{trip.gallery.label}</p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {trip.gallery.photos.map((photo) => (
                <PhotoFrame key={photo.file} photo={photo} size="small" />
              ))}
            </div>
          </div>
        )}

        <PhotoFrame photo={trip.photos[4]} size="large" />
        <Moment moment={trip.moments[2]} />
      </div>
    </section>
  );
}

export default function TravelPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="w-full flex-1">
        <section className="mx-auto max-w-site px-4 pb-24 pt-32 md:px-8">
          <h1 className="font-serif text-2xl font-light text-foreground md:text-3xl">Travel</h1>
          <p className="mt-6 max-w-2xl font-sans text-lg text-muted">
            Every trip, in the order it happened, in one continuous scroll.
          </p>
        </section>

        <div className="mx-auto max-w-site space-y-32 px-4 pb-32 md:px-8">
          {trips.map((trip, i) => (
            <TripChapter key={trip.id} trip={trip} index={i} />
          ))}

          <div>
            <p className="eyebrow mb-2">Next stop</p>
            <p className="font-serif text-2xl font-light text-muted">To be determined</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
