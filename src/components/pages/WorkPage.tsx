import { format } from 'date-fns';
import PageShell from '@/components/PageShell';
import { experiences, skillGroups } from '@/data/experience';

const formatDate = (date?: string) => {
  if (!date) return 'Present';
  try {
    return format(new Date(date), 'MMM yyyy');
  } catch {
    return 'Present';
  }
};

export default function WorkPage() {
  return (
    <PageShell title="Experience" intro="Machine learning, computer vision, and data.">
      <div className="max-w-4xl space-y-16">
        {experiences.map((exp) => (
          <article key={exp.id}>
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-8">
              <h2 className="font-serif text-xl font-light text-foreground">{exp.jobTitle}</h2>
              <p className="shrink-0 font-sans text-sm tabular-nums text-muted">
                {formatDate(exp.startDate)} – {formatDate(exp.endDate)}
              </p>
            </div>
            <p className="mt-1 font-sans text-base text-muted">
              <span className="text-foreground">{exp.companyName}</span> · {exp.location}
            </p>

            <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-muted">
              {exp.bullets.map((b, i) => (
                <li key={i} className="font-sans text-base text-muted">
                  {b}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <section className="mt-24 max-w-4xl">
        <h2 className="font-serif text-xl font-light text-foreground md:text-2xl">Skills</h2>
        <div className="mt-8 space-y-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-8">
              <h3 className="font-sans text-base text-foreground md:basis-1/4 md:shrink-0">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
