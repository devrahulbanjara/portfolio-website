"use client";

import { useState } from "react";
import { projects } from "@/content/profile";
import { ProjectList } from "@/components/site/ProjectList";
import { kindOf } from "@/lib/format";

const builds = projects.filter((p) => p.category !== "OpenSource");
const openSource = projects.filter((p) => p.category === "OpenSource");

export function WorkBrowser() {
  const kinds = [...new Set(builds.map(kindOf))];
  const [filter, setFilter] = useState<string | null>(null);
  const items = filter ? builds.filter((p) => kindOf(p) === filter) : builds;
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        <button type="button" className={filter === null ? "is-on" : ""} onClick={() => setFilter(null)} aria-pressed={filter === null}>
          All <sup>{builds.length}</sup>
        </button>
        {kinds.map((k) => (
          <button key={k} type="button" className={filter === k ? "is-on" : ""} onClick={() => setFilter(k)} aria-pressed={filter === k}>
            {k} <sup>{builds.filter((p) => kindOf(p) === k).length}</sup>
          </button>
        ))}
      </div>
      <ProjectList key={filter ?? "all"} items={items} />

      {openSource.length > 0 && (
        <section className="work-group" aria-labelledby="open-source">
          <h2 id="open-source" className="work-group-title" data-reveal>
            Open source contributions <sup>{openSource.length}</sup>
          </h2>
          <p className="work-group-lede" data-reveal>
            Small tools I built for my own daily use, for things my operating system doesn&apos;t do, or doesn&apos;t do well enough. Free for anyone to install.
          </p>
          <ProjectList items={openSource} />
        </section>
      )}

      <section className="work-more" aria-labelledby="more-on-github">
        <h2 id="more-on-github" className="work-group-title" data-reveal>
          More on GitHub
        </h2>
        <p className="work-group-lede" data-reveal>
          These are a handful I picked to write up. Experiments, smaller tools and works in progress live on my GitHub.
        </p>
        <a
          className="pill-btn pill-btn-dark work-more-btn"
          href="https://github.com/devrahulbanjara?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          data-reveal
          data-ev="cta_click"
          data-ev-where="work_github"
        >
          See all my repositories ↗
        </a>
      </section>
    </>
  );
}
