import PageShell from '@/components/PageShell';
import { education } from '@/data/experience';

export default function EducationPage() {
  return (
    <PageShell title="Education">
      <div className="max-w-4xl space-y-16">
        {education.map((entry) => (
          <article key={entry.school}>
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-8">
              <h2 className="font-serif text-xl font-light text-foreground">{entry.school}</h2>
              <p className="shrink-0 font-sans text-sm tabular-nums text-muted">{entry.period}</p>
            </div>
            <p className="mt-1 font-sans text-base text-muted">
              <span className="text-foreground">{entry.degree}</span> · {entry.location}
            </p>
            {entry.program && (
              <p className="mt-4 font-sans text-base text-muted">{entry.program}</p>
            )}
          </article>
        ))}
      </div>
    </PageShell>
  );
}
