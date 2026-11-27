import type { Metadata } from "next";
import Link from "next/link";
import { projects, site, person } from "@/content/profile";
import { JsonLd } from "@/components/site/JsonLd";
import "./inkwell.css";

/**
 * Hand-built case study for Inkwell. Like the Omarchy page, it wears the platform
 * the app lives on: a macOS desktop with a menu bar, Liquid Glass windows with
 * traffic lights, Inkwell's violet wallpaper and its "Fix grammar…" pill.
 */

const p = projects.find((x) => x.slug === "inkwell")!;
const next = projects[(projects.indexOf(p) + 1) % projects.length];
const SITE = "https://inkwell.rahuldevbanjara.com.np";
const REPO = "https://github.com/devrahulbanjara/inkwell";
const DMG = "https://github.com/devrahulbanjara/inkwell/releases/latest/download/Inkwell.dmg";
const BREW = "brew install --cask devrahulbanjara/inkwell/inkwell";

export const metadata: Metadata = {
  title: `${p.title} — AI writing help in every Mac app`,
  description: p.summary,
  alternates: { canonical: `/work/${p.slug}` },
  openGraph: { type: "article", title: p.title, description: p.tagline },
};

const detour = [
  ["Select what you wrote", "Mail"],
  ["Copy it", "⌘C"],
  ["Switch to the browser", "⌘Tab"],
  ["Find the ChatGPT or Claude tab", "Browser"],
  ["Type “fix the grammar in this:”", ""],
  ["Paste", "⌘V"],
  ["Wait, then skim the answer", ""],
  ["Copy the part you need", ""],
  ["Switch back", "⌘Tab"],
  ["Select your draft and paste over it", "⌘V"],
];

const triggers = [
  ["?fix", "Spelling, grammar and punctuation"],
  ["?rewrite", "Reads more clearly"],
  ["?formal", "Polite and professional"],
  ["?short", "Says it in fewer words"],
  ["?ask", "Answers the question"],
  ["?reply", "Drafts a reply below"],
  ["?en", "Translates to English"],
];

const providers = [
  { name: "Gemini", logo: "gemini.svg", bg: "#fff", cost: "Free API key", text: "Primary and fallback models from the free tier, with as many keys as you like." },
  { name: "Groq", logo: "groq.svg", bg: "#F55036", cost: "Free API key", text: "Very fast open models. A second free option when Gemini is resting." },
  { name: "Claude Code", logo: "claude.svg", bg: "#F7F2E8", cost: "Your Claude plan", text: "Runs the signed-in claude CLI headless, with tools and sessions turned off." },
  { name: "Codex", logo: "openai.svg", bg: "#000", cost: "Your ChatGPT plan", text: "Runs codex exec read-only and ephemeral, using the login you already have." },
];

function Win({ title, children, className = "", focus }: { title: string; children: React.ReactNode; className?: string; focus?: boolean }) {
  return (
    <section className={`ink-win ${focus ? "is-focus" : ""} ${className}`} data-reveal>
      <header className="ink-win-bar">
        <span className="ink-lights" aria-hidden>
          <i /> <i /> <i />
        </span>
        <span className="ink-win-title">{title}</span>
      </header>
      <div className="ink-win-body">{children}</div>
    </section>
  );
}

function Spark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="ink-spark">
      <path d="M10 3c.5 4.2 1.8 5.5 6 6-4.2.5-5.5 1.8-6 6-.5-4.2-1.8-5.5-6-6 4.2-.5 5.5-1.8 6-6zM18 13c.3 2.3 1 3 3.3 3.3-2.3.3-3 1-3.3 3.3-.3-2.3-1-3-3.3-3.3 2.3-.3 3-1 3.3-3.3z" />
    </svg>
  );
}

function Shot({ name, alt, w, h }: { name: string; alt: string; w: number; h: number }) {
  return (
    <picture>
      <source type="image/avif" srcSet={`/work/inkwell/${name}.avif`} />
      <img src={`/work/inkwell/${name}.png`} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
    </picture>
  );
}

export default function InkwellPage() {
  return (
    <article className="ink">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: p.title,
          headline: p.tagline,
          description: p.summary,
          url: `${site.url}/work/${p.slug}`,
          sameAs: [SITE, REPO],
          downloadUrl: DMG,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "macOS 14 or later",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          author: { "@id": `${site.url}/#person`, name: person.name },
          dateCreated: p.year,
          keywords: p.stack.join(", "),
        }}
      />

      {/* macOS menu bar */}
      <div className="ink-bar" aria-hidden>
        <span className="ink-bar-left">
          <b>Inkwell</b>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Window</span>
        </span>
        <span className="ink-bar-right">
          <span className="ink-bar-app">
            <svg viewBox="0 0 24 24">
              <path d="M15 4.5l4.5 4.5L10 18.5l-5 1 1-5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M2.5 21.5c1.5-1.3 2.8-1.3 4 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
          <span className="ink-bar-dim">Listening · Gemini</span>
          <span>Fri 9:41</span>
        </span>
      </div>

      <div className="ink-desk">
        {/* Hero */}
        <Win title="Inkwell — case study" focus className="ink-hero">
          <Link href="/work" className="ink-back">
            ‹ Projects
          </Link>
          <div className="ink-hero-head">
            {/* eslint-disable-next-line @next/next/no-img-element -- app icon */}
            <img src="/work/inkwell/icon.png" alt="" width={96} height={96} className="ink-icon" />
            <div>
              <h1 className="ink-title">{p.title}</h1>
              <p className="ink-sub">AI writing help in every Mac app, from the menu bar.</p>
            </div>
          </div>
          <p className="ink-lede">
            Type <code className="ink-trig">?fix</code> at the end of anything you write, in any app, and the corrected text replaces it. No tab to switch to, no prompt to write, and{" "}
            <em>no new subscription</em>: it runs on free Gemini and Groq keys, or the Claude and ChatGPT plans you already have.
          </p>

          <div className="ink-demo" aria-label="Example: a message fixed in place">
            <div className="ink-field">
              hey can u send me the reprot by tmrw <span className="ink-t">?fix</span>
            </div>
            <div className="ink-pill">
              <Spark /> Fix grammar…
            </div>
            <div className="ink-field is-done">Hey, can you send me the report by tomorrow?</div>
          </div>

          <dl className="ink-meta">
            <div>
              <dt>Role</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                {p.status} · {p.year} · macOS 14+
              </dd>
            </div>
            <div>
              <dt>Install</dt>
              <dd>
                <code>{BREW}</code>
              </dd>
            </div>
            <div>
              <dt>Links</dt>
              <dd className="ink-links">
                {p.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" data-ev="cs_link" data-ev-slug={p.slug} data-ev-label={l.label}>
                    {l.label} ↗
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </Win>

        <Win title="Activity Monitor — at a glance" className="ink-stats-win">
          <div className="ink-stats">
            {p.results.map((r) => (
              <div key={r.metric} className="ink-stat">
                <strong>{r.value}</strong>
                <span>{r.metric}</span>
              </div>
            ))}
          </div>
        </Win>

        {/* Problem */}
        <Win title="The detour">
          <h2 className="ink-h">The problem</h2>
          <p className="ink-p">{p.problem}</p>
          <div className="ink-compare">
            <div className="ink-card">
              <div className="ink-card-h">
                <span>The usual way</span>
                <span className="ink-count">10 steps · 3 apps</span>
              </div>
              <ol className="ink-detour">
                {detour.map(([s, k]) => (
                  <li key={s}>
                    <span>{s}</span>
                    {k && (k.startsWith("⌘") ? <kbd>{k}</kbd> : <em>{k}</em>)}
                  </li>
                ))}
              </ol>
            </div>
            <div className="ink-card is-new">
              <div className="ink-card-h">
                <span>With Inkwell</span>
                <span className="ink-count is-accent">1 step · 0 apps</span>
              </div>
              <div className="ink-one">
                <div className="ink-field">
                  …by tmrw <span className="ink-t">?fix</span>
                </div>
                <div className="ink-pill">
                  <Spark /> Fix grammar…
                </div>
                <div className="ink-field is-done">…by tomorrow?</div>
              </div>
              <p className="ink-note">
                Same result, in the same place. <kbd>⌘Z</kbd> brings the original back.
              </p>
            </div>
          </div>
        </Win>

        {/* Built + flow */}
        <div className="ink-tile-2">
          <Win title="What I built">
            <h2 className="ink-h">What I did</h2>
            <ol className="ink-steps">
              {p.approach.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ol>
          </Win>
          <div className="ink-col">
            <Win title="Terminal — how a trigger flows">
              <h2 className="ink-h">How it works</h2>
              <pre className="ink-code">{`you type "… ?fix"
├─ KeyMonitor      last 64 keystrokes, in memory only
├─ TextBridge      read the field (Accessibility API,
│                  or ⌘A ⌘C if the app hides its text)
├─ AIRouter        plan of (key, model) pairs
│  ├─ skip pairs that are cooling down
│  ├─ 429 → rest until the limit resets
│  └─ next pair, until one answers
├─ focus changed?  → result goes to the clipboard
└─ paste with ⌘V   undo works, clipboard restored`}</pre>
            </Win>
            <Win title="Triggers">
              <h2 className="ink-h">Seven to start, any number more</h2>
              <ul className="ink-triggers">
                {triggers.map(([t, d]) => (
                  <li key={t}>
                    <code className="ink-trig">{t}</code>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <p className="ink-note">Each trigger is an editable template that either replaces the text or inserts the result below it.</p>
            </Win>
          </div>
        </div>

        {/* Screenshots */}
        <Win title="Menu bar — the real app" focus>
          <h2 className="ink-h">Everything is one click away</h2>
          <p className="ink-p">No settings window needed: usage, providers, keys, models and triggers all live in the menu bar.</p>
          <div className="ink-shots">
            <figure>
              <Shot name="dashboard" alt="Inkwell dashboard: runs, tokens, words processed, AI time and a weekly activity chart" w={340} h={647} />
              <figcaption>
                <b>Click the icon</b> for this week&apos;s runs, tokens and words, and the active provider.
              </figcaption>
            </figure>
            <figure>
              <Shot name="providers" alt="Provider page: Gemini, Groq, Claude Code and Codex, API keys and model order" w={340} h={523} />
              <figcaption>
                <b>The provider page</b> adds keys and sets which models are tried, in order.
              </figcaption>
            </figure>
            <figure>
              <Shot name="menu" alt="Right-click menu with pause, provider, model, API key and trigger controls" w={340} h={331} />
              <figcaption>
                <b>Right-click</b> to pause, switch provider or model, and toggle keys or triggers.
              </figcaption>
            </figure>
          </div>
        </Win>

        {/* Providers */}
        <Win title="AI Provider">
          <h2 className="ink-h">Runs on what you already have</h2>
          <div className="ink-providers">
            {providers.map((v) => (
              <div key={v.name} className="ink-provider">
                <span className="ink-logo" style={{ background: v.bg }}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- provider mark */}
                  <img src={`/work/inkwell/${v.logo}`} alt="" width={30} height={30} />
                </span>
                <h3>{v.name}</h3>
                <p className="ink-cost">{v.cost}</p>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
          <p className="ink-note">
            Gemini&apos;s free limits are per Google Cloud project and reset at midnight Pacific, so the router rests a limited key and model until exactly then instead of retrying blindly.
          </p>
        </Win>

        {/* Decisions + limitations */}
        <div className="ink-tile-2">
          <Win title="Decisions">
            <h2 className="ink-h">Key decisions</h2>
            <div className="ink-decisions">
              {p.decisions?.map((d) => (
                <div key={d.title}>
                  <h3>{d.title}</h3>
                  <p>{d.body}</p>
                </div>
              ))}
            </div>
          </Win>
          <Win title="Known issues">
            <h2 className="ink-h">Limitations</h2>
            <ul className="ink-limits">
              {p.limitations?.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </Win>
        </div>

        <Win title="What I learned" focus>
          <h2 className="ink-h">What I learned</h2>
          {p.lessons?.map((l) => (
            <p key={l} className="ink-p">
              {l}
            </p>
          ))}
          <div className="ink-cta">
            <a className="ink-btn" href={SITE} target="_blank" rel="noopener noreferrer" data-ev="cs_link" data-ev-slug={p.slug} data-ev-label="Website">
              Visit the website
            </a>
            <a className="ink-btn is-ghost" href={DMG} data-ev="cs_link" data-ev-slug={p.slug} data-ev-label="Download">
              Download for Mac
            </a>
            <a className="ink-btn is-ghost" href={REPO} target="_blank" rel="noopener noreferrer" data-ev="cs_link" data-ev-slug={p.slug} data-ev-label="GitHub">
              Source on GitHub
            </a>
          </div>
          <pre className="ink-code ink-brew">
            <span className="ink-dim">$</span> {BREW}
          </pre>
        </Win>
      </div>

      <Link href={`/work/${next.slug}`} className="cs-next wrap ink-next" data-ev="cs_next">
        <span className="label">Next project</span>
        <strong>{next.title}</strong>
        <span className="sub">{next.tagline}</span>
      </Link>
    </article>
  );
}
