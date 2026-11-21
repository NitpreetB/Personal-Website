import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { format } from 'date-fns';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';
import { featuredProjects } from '@/data/projects';
import { experiences } from '@/data/experience';
import { site } from '@/data/site';

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Header />

      <main className="w-full">
        {/* --- HERO --- */}
        <section className="relative flex min-h-[90vh] w-full flex-col justify-end pb-24 pt-32">
          <div className="absolute inset-0 overflow-hidden" aria-hidden>
            <Image
              src="/photos/night-walk.jpg"
              alt=""
              loading="eager"
              frameClassName="h-full w-full"
              className="h-full w-full object-cover opacity-50"
            />
            <div className="hero-scrim absolute inset-0" />
          </div>

          <div className="relative mx-auto w-full max-w-site px-4 md:px-8">
            <h1 className="font-serif text-display font-light tracking-tight text-foreground">
              {site.name}
            </h1>
            <p className="mt-8 max-w-2xl font-sans text-lg text-foreground md:text-xl">
              {site.headline}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link to="/projects" className="btn-primary">
                View projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`mailto:${site.email}`} className="link">
                Email me
              </a>
            </div>
          </div>
        </section>

        {/* --- FEATURED: RouteGrade --- */}
        <section className="w-full py-24">
          <div className="mx-auto max-w-site px-4 md:px-8">
            <h2 className="font-serif text-2xl font-light text-foreground md:text-3xl">
              Projects
            </h2>

            {/* Card radius lg (16px) with 8px padding → image radius md (8px) */}
            <article className="mt-12 rounded-lg bg-surface p-2">
              <Link to="/routegrade" className="group block">
                <Image
                  src="/photos/routegrade-app.jpg"
                  alt="RouteGrade showing a 4.9 km loop in downtown Toronto graded B, with elevation and quietness scores beside the map"
                  width={1600}
                  height={1000}
                  frameClassName="aspect-[16/10] w-full rounded-md"
                  className="h-full w-full object-cover"
                />
              </Link>
              <div className="grid grid-cols-1 gap-6 px-4 py-8 md:grid-cols-12 md:px-6">
                <div className="md:col-span-7">
                  <h3 className="font-serif text-xl text-foreground md:text-2xl">
                    <Link to="/routegrade" className="transition-colors duration-200 hover:text-accent">
                      RouteGrade
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-xl font-sans text-base text-muted">
                    Plans running and walking loops from any address, then grades each one on
                    traffic, lighting, sidewalks, elevation, scenery and reported safety incidents.
                  </p>
                </div>
                <div className="flex flex-col gap-4 md:col-span-5 md:items-end md:justify-end">
                  <ul className="flex flex-wrap gap-2 md:justify-end">
                    {['Next.js', 'FastAPI', 'PostgreSQL', 'OSRM', 'dbt'].map((t) => (
                      <li key={t} className="chip !bg-background">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-6">
                    <Link to="/routegrade" className="link">
                      Case study <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a
                      href="https://routegrade-web.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      Open the app <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </article>

            {/* Other featured projects */}
            <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <Link key={project.id} to={`/projects/${project.id}`} className="group block">
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      frameClassName="mb-4 aspect-[16/10] w-full rounded-md"
                      className="h-full w-full object-cover"
                    />
                  )}
                  <h3 className="font-serif text-xl text-foreground transition-colors duration-200 group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mt-2 font-sans text-base text-muted">{project.shortDescription}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </Link>
              ))}
            </div>

            <Link to="/projects" className="link mt-12">
              All projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* --- ABOUT --- */}
        <section className="w-full py-24">
          <div className="mx-auto max-w-site px-4 md:px-8">
            <p className="max-w-4xl font-serif text-xl font-light text-foreground md:text-2xl">
              I use engineering to make things work and data to prove they do.
            </p>
            <p className="mt-6 max-w-2xl font-sans text-lg text-muted">
              I'm doing a Master of Data Science at UBC. Before that I finished a mechatronics
              engineering degree at the University of Waterloo and spent over two years working in
              industry.
            </p>
            <Link to="/story" className="link mt-8">
              Read my story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* --- EXPERIENCE --- */}
        <section className="w-full py-24">
          <div className="mx-auto max-w-site px-4 md:px-8">
            <h2 className="font-serif text-2xl font-light text-foreground md:text-3xl">
              Experience
            </h2>
            <ul className="mt-12 space-y-8">
              {experiences.map((exp) => (
                <li
                  key={exp.id}
                  className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <div>
                    <h3 className="font-serif text-lg text-foreground">{exp.companyName}</h3>
                    <p className="font-sans text-sm text-muted">{exp.jobTitle}</p>
                  </div>
                  <p className="shrink-0 font-sans text-sm tabular-nums text-muted">
                    {format(new Date(exp.startDate), 'MMM yyyy')} –{' '}
                    {exp.endDate ? format(new Date(exp.endDate), 'MMM yyyy') : 'Present'}
                  </p>
                </li>
              ))}
            </ul>
            <Link to="/work" className="link mt-12">
              Full experience <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
