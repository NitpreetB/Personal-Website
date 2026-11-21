import PageShell from '@/components/PageShell';
import { Image } from '@/components/ui/image';

const chapters = [
  {
    year: '2003',
    title: 'Mississauga, Ontario',
    text: 'Born and raised in a city that thrives on its own diversity — the kind of place where every block sounds a little different.',
  },
  {
    year: '2021',
    title: 'University of Waterloo',
    text: 'Started Honours Mechatronics Engineering. Picked the degree that refuses to choose between mechanical, electrical, software, and control.',
  },
  {
    year: '2022 – 2024',
    title: 'The co-op years',
    text: 'GANs for phytoplankton at Blue Lion Labs, machine vision at ATS Life Sciences, MLOps pipelines at Arcturus Networks. Each term a different corner of the machine-intelligence world.',
  },
  {
    year: '2025',
    title: 'Super.com',
    text: 'Moved into data — pricing models, dbt pipelines, and dashboards that move real revenue. Currently finishing my final year at Waterloo.',
  },
];

export default function StoryPage() {
  return (
    <PageShell
      title="My story so far"
      intro="I was born in Mississauga, Ontario in 2003. The rest is still being written — here's the plot so far."
    >
      <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12">
        <ol className="max-w-3xl space-y-12 lg:col-span-7">
          {chapters.map((chapter) => (
            <li key={chapter.year}>
              <p className="font-sans text-sm tabular-nums text-muted">{chapter.year}</p>
              <h2 className="mt-1 font-serif text-xl font-light text-foreground">{chapter.title}</h2>
              <p className="mt-3 font-sans text-base text-muted md:text-lg">{chapter.text}</p>
            </li>
          ))}
        </ol>

        <figure className="lg:sticky lg:top-32 lg:col-span-5">
          <Image
            src="/photos/lantern.jpg"
            alt="Two friends laughing in a dim bar under a hanging glass lantern, one blurred mid-motion"
            frameClassName="aspect-[3/4] w-full rounded-lg"
            className="h-full w-full object-cover"
          />
          <figcaption className="mt-3 font-sans text-sm text-muted">Low light, good company</figcaption>
        </figure>
      </div>
    </PageShell>
  );
}
