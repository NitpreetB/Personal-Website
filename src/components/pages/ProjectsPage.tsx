import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageShell from '@/components/PageShell';
import { Image } from '@/components/ui/image';
import { projects } from '@/data/projects';

export default function ProjectsPage() {
  return (
    <PageShell
      title="Projects"
      intro="Computer vision, controls, reinforcement learning, and the occasional web app — built to learn something each time."
    >
      {/* Featured: RouteGrade, full width with the real app screenshot */}
      <Link to="/routegrade" className="group block rounded-lg bg-surface p-2">
        <Image
          src="/photos/routegrade-app.jpg"
          alt="RouteGrade showing a graded loop route on the map"
          width={1600}
          height={1000}
          frameClassName="aspect-[16/10] w-full rounded-md"
          className="h-full w-full object-cover"
        />
        <div className="flex flex-col gap-2 px-4 py-6 md:flex-row md:items-baseline md:justify-between md:px-6">
          <h2 className="font-serif text-xl text-foreground transition-colors duration-200 group-hover:text-accent md:text-2xl">
            RouteGrade
          </h2>
          <p className="font-sans text-base text-muted">
            Route planning that grades every loop for runners and walkers
          </p>
        </div>
      </Link>

      <ul className="mt-24 space-y-16">
        {projects.map((project) => (
          <li key={project.id}>
            <Link
              to={`/projects/${project.id}`}
              className="group grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-8"
            >
              {project.image && (
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  frameClassName="aspect-[16/10] w-full rounded-md md:col-span-4"
                  className="h-full w-full object-cover"
                />
              )}
              <div className={project.image ? 'md:col-span-8' : 'md:col-span-9'}>
                <h2 className="font-serif text-xl text-foreground transition-colors duration-200 group-hover:text-accent">
                  {project.title}
                </h2>
                <p className="mt-2 max-w-2xl font-sans text-base text-muted">
                  {project.shortDescription}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              {!project.image && (
                <span className="hidden items-start justify-end font-sans text-sm text-accent md:col-span-3 md:flex">
                  <span className="inline-flex items-center gap-2">
                    Case study <ArrowRight className="h-4 w-4" />
                  </span>
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
