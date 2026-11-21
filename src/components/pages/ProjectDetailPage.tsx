import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';
import { projects } from '@/data/projects';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const index = projects.findIndex((p) => p.id === id);
  const project = index >= 0 ? projects[index] : null;
  const next = index >= 0 ? projects[(index + 1) % projects.length] : null;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="mx-auto w-full max-w-site flex-1 px-4 pb-24 pt-32 md:px-8">
        {!project ? (
          <div className="py-32 text-center">
            <h1 className="mb-6 font-serif text-2xl font-light text-foreground">
              Project not found
            </h1>
            <Link to="/projects" className="link">
              <ArrowLeft className="h-4 w-4" />
              All projects
            </Link>
          </div>
        ) : (
          <>
            <Link to="/projects" className="link mb-12">
              <ArrowLeft className="h-4 w-4" />
              All projects
            </Link>

            <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h1 className="max-w-4xl font-serif text-2xl font-light tracking-tight text-foreground md:text-3xl">
                {project.title}
              </h1>

              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer" className="btn-primary shrink-0">
                  View source
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>

            <ul className="mb-16 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="chip">
                  {tag}
                </li>
              ))}
            </ul>

            {project.image && (
              <Image
                src={project.image}
                alt={`${project.title} screenshot`}
                frameClassName="mb-16 aspect-[16/10] w-full rounded-lg"
                className="h-full w-full object-cover"
              />
            )}

            <div className="grid gap-16 md:grid-cols-3 lg:gap-24">
              <div className="space-y-12 md:col-span-2">
                {(
                  [
                    ['Overview', project.shortDescription],
                    ['Problem', project.problemStatement],
                    ['Approach', project.approachTaken],
                    ['Results', project.resultsImpact],
                  ] as const
                ).map(
                  ([heading, body]) =>
                    body && (
                      <section key={heading}>
                        <h2 className="eyebrow mb-3">{heading}</h2>
                        <p className="whitespace-pre-line font-sans text-lg text-foreground">
                          {body}
                        </p>
                      </section>
                    )
                )}
              </div>

              {project.toolsUsed?.length ? (
                <aside className="md:col-span-1">
                  <div className="sticky top-32">
                    <h2 className="eyebrow mb-4">Tools</h2>
                    <ul className="space-y-2">
                      {project.toolsUsed.map((tool) => (
                        <li key={tool} className="font-sans text-base text-muted">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                </aside>
              ) : null}
            </div>

            {next && next.id !== project.id && (
              <Link to={`/projects/${next.id}`} className="group mt-24 block">
                <p className="eyebrow mb-2">Next project</p>
                <span className="inline-flex items-center gap-4 font-serif text-xl font-light text-foreground transition-colors duration-200 group-hover:text-accent md:text-2xl">
                  {next.title}
                  <ArrowRight className="h-4 w-4 text-accent" />
                </span>
              </Link>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
