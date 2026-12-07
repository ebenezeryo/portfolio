import type { Metadata } from "next";
import { credentials } from "@/content/credentials";
import { education } from "@/content/education";

export const metadata: Metadata = {
  title: "Credentials",
  description: "Academic qualifications and professional credentials for Ebenezer Oluwafemi.",
};

export default function CredentialsPage() {
  return (
    <main>
      <section className="section-padding pt-28 bg-background text-foreground">
        <div className="container mx-auto max-w-5xl px-6">
          <header className="mb-12">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
              Credentials
            </p>
            <h1 className="mb-4 text-4xl font-bold">Qualifications and training</h1>
            <p className="max-w-3xl text-muted-foreground">
              Academic qualifications and approved professional learning are presented
              separately. Certificates are linked only when a legitimate verification
              destination is available.
            </p>
          </header>

          <section aria-labelledby="academic-qualifications">
            <h2 id="academic-qualifications" className="mb-6 text-2xl font-semibold">
              Academic qualifications
            </h2>
            {education.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {education.map((qualification) => (
                  <article
                    key={qualification.id}
                    className="professional-card rounded-lg p-6"
                  >
                    <h3 className="text-xl font-semibold">{qualification.qualification}</h3>
                    {qualification.period && (
                      <p className="mt-2 text-muted-foreground">{qualification.period}</p>
                    )}
                    {qualification.institution && (
                      <p className="mt-2 text-muted-foreground">{qualification.institution}</p>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No academic qualifications are currently published.</p>
            )}
          </section>

          <section aria-labelledby="professional-credentials" className="mt-12">
            <h2 id="professional-credentials" className="mb-6 text-2xl font-semibold">
              Professional credentials
            </h2>
            {credentials.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {credentials.map((credential) => (
                  <article
                    key={credential.id}
                    className="professional-card rounded-lg p-6"
                  >
                    <h3 className="text-xl font-semibold">{credential.name}</h3>
                    <p className="mt-2 text-muted-foreground">{credential.issuer}</p>
                    {credential.date && (
                      <p className="mt-2 text-sm text-muted-foreground">{credential.date}</p>
                    )}
                    {credential.credentialUrl && (
                      <a
                        href={credential.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline"
                      >
                        Verify credential
                      </a>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">
                No professional certification or fellowship records are currently published.
              </p>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}
