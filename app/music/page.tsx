import type { Metadata } from "next";
import { musicPortfolio } from "@/content/music";

export const metadata: Metadata = {
  title: "Music Portfolio",
  description: "Music education, instrumental instruction and creative portfolio of Ebenezer Oluwafemi.",
};

export default function MusicPage() {
  return (
    <main>
      <section className="section-padding pt-28 bg-background text-foreground">
        <div className="container mx-auto max-w-5xl px-6">
          <header className="mb-12">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
              Music Portfolio
            </p>
            <h1 className="mb-4 text-4xl font-bold">Music education and practice</h1>
            <p className="max-w-3xl text-muted-foreground">
              This portfolio documents approved music education, instruments, theory
              topics and creative software. Performance, recording and composition
              evidence is published only when supplied and approved.
            </p>
          </header>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="professional-card rounded-lg p-6">
              <h2 className="mb-4 text-xl font-semibold">Education</h2>
              {musicPortfolio.education.map((qualification) => (
                <p key={qualification.id} className="text-muted-foreground">
                  {qualification.qualification}
                  {qualification.period ? ` — ${qualification.period}` : ""}
                </p>
              ))}
            </article>

            <article className="professional-card rounded-lg p-6">
              <h2 className="mb-4 text-xl font-semibold">Instruments</h2>
              <ul className="flex flex-wrap gap-2">
                {musicPortfolio.instruments.map((instrument) => (
                  <li key={instrument} className="rounded-md border border-border px-3 py-2 text-sm">
                    {instrument}
                  </li>
                ))}
              </ul>
            </article>

            <article className="professional-card rounded-lg p-6">
              <h2 className="mb-4 text-xl font-semibold">Music theory</h2>
              <ul className="list-disc pl-5 text-muted-foreground">
                {musicPortfolio.theoryTopics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </article>

            <article className="professional-card rounded-lg p-6">
              <h2 className="mb-4 text-xl font-semibold">Creative software</h2>
              <ul className="flex flex-wrap gap-2">
                {musicPortfolio.software.map((software) => (
                  <li key={software} className="rounded-md border border-border px-3 py-2 text-sm">
                    {software}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {musicPortfolio.evidence.length === 0 && (
            <p className="mt-10 text-sm text-muted-foreground">
              Approved audio, video and sheet-music evidence will appear here when available.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
