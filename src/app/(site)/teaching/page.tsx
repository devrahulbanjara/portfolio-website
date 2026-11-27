import type { Metadata } from "next";
import { PageIntro, Section } from "@/components/site/PageIntro";
import { teaching, person, site } from "@/content/profile";
import { fmtMonth } from "@/lib/format";
import { JsonLd } from "@/components/site/JsonLd";

export const metadata: Metadata = {
  title: "Teaching — Python, Data Science and ML on AWS",
  description: `${person.name} teaches Python, data science and machine learning on AWS — cohorts, company workshops and AWS certification prep.`,
  alternates: { canonical: "/teaching" },
};

export default function TeachingPage() {
  return (
    <>
      <JsonLd
        data={teaching.courses.map((c) => ({
          "@context": "https://schema.org",
          "@type": "Course",
          name: c.title,
          description: c.description,
          provider: { "@type": "Person", name: person.name, url: site.url },
        }))}
      />
      <PageIntro
        title="I also teach"
        lede="I teach the AWS Machine Learning Engineer certification at TekBay Academy, in person and through a recorded course."
        cta={{ href: "/contact", label: "Book a workshop" }}
      />

      <section className="section wrap">
        <div className="stats">
          {teaching.stats.map((s, i) =>
            s.url ? (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="stat stat-link" data-reveal style={{ ["--d" as string]: i }} data-ev="cta_click" data-ev-where="teaching_stat">
                <strong>
                  {s.value}
                  <span className="stat-ext" aria-hidden>
                    ↗
                  </span>
                </strong>
                <span>{s.label}</span>
              </a>
            ) : (
              <div key={s.label} className="stat" data-reveal style={{ ["--d" as string]: i }}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ),
          )}
        </div>
        <a className="teach-feature" href="https://tekbay.academy/" target="_blank" rel="noopener noreferrer" data-reveal data-ev="cta_click" data-ev-where="teaching_tekbay">
          <picture>
            <source type="image/avif" srcSet="/teaching/tekbay-mla.avif" />
            <img src="/teaching/tekbay-mla.png" alt="TekBay Academy's AWS Certified Machine Learning Engineer – Associate course page, with Rahul Dev Banjara as the trainer" width={1600} height={894} loading="lazy" decoding="async" />
          </picture>
        </a>
      </section>

      <Section label="Courses I teach" wide>
        <ul className="rows-list">
          {teaching.courses.map((c) => (
            <li key={c.id} data-reveal>
              {/* Left: what the course is (where/how, name, who it's for). Right: what's in it. */}
              <article className="course">
                <header className="course-head">
                  <p className="course-eyebrow">{c.learners ? `${c.learners} learners · ${c.format}` : c.format}</p>
                  <h3 className="course-title">{c.title}</h3>
                  <p className="course-for">
                    <span>For</span> {c.audience}
                  </p>
                </header>
                <div className="course-body">
                  <p className="course-desc">{c.description}</p>
                  <p className="course-outcome">
                    <span>By the end</span> {c.outcome}
                  </p>
                  <ul className="chip-row course-topics" aria-label="Topics">
                    {c.topics.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="How I teach">
        <div className="prose-text">
          {teaching.philosophy.map((p, i) => (
            <p key={i} data-reveal style={{ ["--d" as string]: i }}>
              {p}
            </p>
          ))}
        </div>
      </Section>

      {teaching.talks.length > 0 && (
      <Section label="Talks I've given">
        <ul className="rows-list">
          {teaching.talks.map((t) => (
            <li key={t.title} data-reveal>
              <div className="row-item">
                <span className="row-sub" style={{ fontSize: "clamp(1.2rem, 1.8vw, 1.5rem)", color: "var(--fg)", letterSpacing: "-0.02em" }}>
                  {t.title}
                </span>
                <span className="row-sub">{t.event}</span>
                <span className="row-meta">{fmtMonth(t.date)}</span>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      )}
    </>
  );
}
