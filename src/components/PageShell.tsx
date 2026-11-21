import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

/** Standard interior-page frame: header, title, optional intro, content, footer. */
export default function PageShell({
  title,
  intro,
  children,
}: {
  title: React.ReactNode;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="w-full flex-1">
        <section className="mx-auto max-w-site px-4 pb-24 pt-32 md:px-8">
          <div className="mb-16 md:mb-24">
            <h1 className="font-serif text-2xl font-light text-foreground md:text-3xl">
              {title}
            </h1>
            {intro && (
              <p className="mt-6 max-w-2xl font-sans text-lg text-muted">{intro}</p>
            )}
          </div>

          {children}
        </section>
      </main>

      <Footer />
    </div>
  );
}
