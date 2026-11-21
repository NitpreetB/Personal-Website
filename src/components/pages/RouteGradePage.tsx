import { MapPin, Route, Gauge, Map, UserCheck, Globe, ArrowUpRight } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { Image } from '@/components/ui/image';

const APP_URL = 'https://routegrade-web.vercel.app';

const features = [
  {
    icon: MapPin,
    title: 'Plan from any address',
    description:
      'Type in a starting point and RouteGrade geocodes it, then plans routes around it with adjustable distance tolerance.',
  },
  {
    icon: Route,
    title: 'Generated loop routes',
    description:
      'Loop candidates are generated from the OpenStreetMap road graph and routed through OSRM, so every option follows real streets and trails.',
  },
  {
    icon: Gauge,
    title: 'Quality scoring',
    description:
      'Every route is graded across 8+ factors — traffic, lighting, sidewalk continuity, elevation, scenery, surface quality, intersections, and reported safety incidents.',
  },
  {
    icon: Map,
    title: 'Interactive map',
    description:
      'Candidates render on an interactive MapLibre GL map so you can compare shapes, elevation, and scores at a glance.',
  },
  {
    icon: UserCheck,
    title: 'Save your routes',
    description:
      'Sign in with Google or a magic link to save routes and revisit them any time from your account dashboard.',
  },
  {
    icon: Globe,
    title: 'Open to everyone',
    description:
      'The full route planning experience works without an account — no login required to explore.',
  },
];

const stackGroups: { label: string; items: string[] }[] = [
  { label: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'MapLibre GL'] },
  { label: 'Backend', items: ['FastAPI', 'SQLAlchemy', 'Alembic', 'PostgreSQL', 'Supabase Auth'] },
  { label: 'Data & providers', items: ['dbt', 'Nominatim', 'OSRM', 'Open-Elevation'] },
];

export default function RouteGradePage() {
  return (
    <PageShell
      title="RouteGrade"
      intro="A route quality platform for runners and walkers — it doesn't just find you a route, it tells you whether it's actually a good one."
    >
      <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
        Open RouteGrade
        <ArrowUpRight className="h-4 w-4" />
      </a>

      <figure className="mt-12 rounded-lg bg-surface p-2">
        <Image
          src="/photos/routegrade-app.jpg"
          alt="RouteGrade showing a 4.9 km loop in downtown Toronto graded B, with distance, time, elevation and a breakdown of why it got that grade"
          width={1600}
          height={1000}
          frameClassName="aspect-[16/10] w-full rounded-md"
          className="h-full w-full object-cover"
        />
        <figcaption className="px-4 py-4 font-sans text-sm text-muted">
          A 4.9 km loop from Nathan Phillips Square, graded B with the score breakdown.
        </figcaption>
      </figure>

      <section className="mt-24 grid grid-cols-1 gap-8 md:grid-cols-12">
        <h2 className="font-serif text-xl font-light text-foreground md:col-span-5 md:text-2xl">
          Not every route is created equal.
        </h2>
        <div className="space-y-6 font-sans text-base text-muted md:col-span-7 md:text-lg">
          <p>
            Most mapping tools answer one question: how do I get from A to B? RouteGrade answers a
            different one — is this a route I&apos;d actually want to run? It assesses streets and
            trails for quality and safety, scoring each candidate on the things that matter when
            you&apos;re on foot: traffic, lighting, sidewalks, elevation, scenery, surface,
            intersections, and reported safety incidents.
          </p>
          <p>
            Give it a starting address and a target distance, and it generates loop routes from the
            real road network, grades each one, and lets you pick the best — then save it for next
            time.
          </p>
        </div>
      </section>

      <section className="mt-24">
        <h2 className="font-serif text-xl font-light text-foreground md:text-2xl">Features</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-lg bg-surface p-6">
              <feature.icon className="h-4 w-4 text-muted" />
              <h3 className="mt-4 font-serif text-lg text-foreground">{feature.title}</h3>
              <p className="mt-2 font-sans text-sm text-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <h2 className="font-serif text-xl font-light text-foreground md:text-2xl">Stack</h2>
        <dl className="mt-8 space-y-6">
          {stackGroups.map((group) => (
            <div key={group.label} className="grid grid-cols-1 items-baseline gap-2 md:grid-cols-12 md:gap-4">
              <dt className="font-sans text-base text-foreground md:col-span-3">{group.label}</dt>
              <dd className="flex flex-wrap gap-2 md:col-span-9">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </PageShell>
  );
}
