"use client";

import { useReveal } from "@/src/lib/reveal";
import { buildMailtoHref, buildWhatsAppHref } from "@/src/lib/contact";
import { Centerpiece } from "./Centerpiece";
import { MarkA, Spark } from "./Marks";

// basePath does not rewrite plain <a href> strings, so prefix static asset links
// (the CV) with NEXT_PUBLIC_BASE_PATH for the GH_PAGES mirror (ADR 0169). Keep
// `CV` a plain string literal so cv-forge's rewiring regex still matches it.
const CV = "/Bar_Moshe_CV_Aimee.pdf";
const CV_HREF = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + CV;

// Work comes first on this page. The posting asks a junior candidate for
// multi-agent orchestration experience, which is the one bullet almost nobody
// can answer, so it gets answered before anything else. Every card opens
// something live. Sources: jobs/aimee/fit.md.
const WORK = [
  {
    title: "One workflow, many workers",
    body: "A single Temporal workflow driving Go, Python and TypeScript workers across three task queues: retries, durable state and failure handling when the pieces are written in different languages and fail independently. Featured on Temporal's own Code Exchange.",
    meta: "Orchestration, featured externally",
    href: "https://temporal.io/code-exchange/cross-language-data-processing-service-with-temporal",
  },
  {
    title: "MDP",
    body: "A compiler with its own MCP server, so an agent can call it as a tool. One declarative source compiles into slides, pages, flyers and reports, deterministically. Published on npm, Apache-2.0, with a live playground.",
    meta: "Agent tooling, on npm",
    href: "https://barmoshe.github.io/mdp/",
  },
  {
    title: "entailer",
    body: "A deterministic verifier for model output. An untrusted translator turns text into a typed IR; a fully deterministic core checks only the IR and never touches raw text. UNKNOWN is a first-class answer.",
    meta: "Guardrails, in code",
    href: "https://barmoshe.github.io/entailer/",
  },
  {
    title: "Biome Synth",
    body: "A browser instrument with five biomes and an AI that moves between five states. It started as a skill that interviews a non-technical person until it has a real brief, and the app was built from that brief. Tone.js, Three.js and Canvas2D. Playable now.",
    meta: "Live, playable",
    href: "https://biome-synth.lovable.app/",
  },
  {
    title: "whereami",
    body: "A published plugin that gives an agent a sense of where it is and what it is allowed to touch. Small, but it is the kind of thing you only build after an agent has done something you did not expect.",
    meta: "Plugin, public repo",
    href: "https://github.com/barmoshe/whereami",
  },
  {
    title: "Israelify",
    body: "A full-stack music app: React front end, Node and MongoDB behind it, with REST, auth, middleware and a custom logger. The plain full-stack proof under everything above.",
    meta: "Full stack",
    href: "https://github.com/Gal-Or/IsraelifyApp",
  },
  {
    title: "DevX Is Dead. Long Live AgentX.",
    body: "An essay on designing systems around an agent's access and flow instead of a developer's, including where orchestrating stops and executing starts.",
    meta: "The thinking behind it",
    href: "https://medium.com/@barmoshe/devx-is-dead-long-live-agentx-bbcff45228fd",
  },
];

// Four cards, one per bullet in the posting. Answered in Bar's words, never
// echoing their vocabulary back at them. Source: jobs/aimee/role.md.
const FOCUS = [
  {
    title: "Systems that run themselves",
    body: "Work that has to survive a retry, a partial failure and a restart without a human watching. That is the unglamorous half, and it is the half that decides whether a demo becomes a product.",
  },
  {
    title: "Knowing when the model is wrong",
    body: "A customer-facing assistant lives or dies on whether you can tell a good answer from a confident one. I build the checking layer as deliberately as the generating layer.",
  },
  {
    title: "Taking a thing all the way",
    body: "Scoping a vague brief, deciding the build, shipping it, deploying it, then owning what comes back. That is my week already, on my own work and on client work.",
  },
  {
    title: "The stack underneath",
    body: "React, Next.js and Node on top; AWS, Docker, Kubernetes, Terraform and CI/CD underneath. A first engineer ends up in all of it, so I have kept both ends live.",
  },
];

const ROLES = [
  {
    what: "Freelance AI Builder",
    where: "Independent",
    when: "2026 to now",
    body: "Scoping briefs and shipping MVPs in hours to days: web apps, landing pages, a production video-rendering pipeline. Intake through deploy, on my own.",
  },
  {
    what: "Software Developer",
    where: "Joomsy",
    when: "2025 to now",
    body: "Primary developer at a five-person startup, across full-stack and DevOps. Built the Stripe integration end to end and owned it from design into production.",
  },
  {
    what: "Customer Support Engineer",
    where: "Wochit",
    when: "2021 to now",
    body: "Technical support for a cloud video editor at scale. Diagnosing real user failures, then feeding what I found back into the product with the dev teams.",
  },
];

export function AimeeApp() {
  useReveal();

  const waHref = buildWhatsAppHref(
    "Hi Bar, saw the page you built for Aimee, let's talk.",
  );
  const mailHref = buildMailtoHref("Bar Moshe, for Aimee");

  return (
    <div className="aimee-root">
      <a className="aimee-skip" href="#main">
        Skip to content
      </a>

      {/* ================= hero ================= */}
      <div className="aimee-band aimee-mesh aimee-grain">
        <header className="aimee-wrap">
          <nav className="aimee-nav" aria-label="Primary">
            <span className="aimee-wordmark">
              <MarkA />
              bar <b>for Aimee</b>
              <Spark size={11} />
            </span>
            <a className="aimee-btn" href={waHref}>
              Let&apos;s talk
            </a>
          </nav>
        </header>

        <main id="main">
          <section className="aimee-wrap aimee-hero" data-reveal>
            <div>
              <h1 className="aimee-display">
                You asked for someone who has actually built this
                <span className="aimee-dot">.</span>
              </h1>
              <p className="aimee-hero-sub">
                I am Bar Moshe. I build the layer underneath AI products: the
                orchestration, the tooling agents run on, and the checks that
                catch a wrong answer before a customer does. It is all public,
                and you can open every piece of it in the next two minutes.
              </p>
              <div className="aimee-cta-row">
                <a className="aimee-btn" href={waHref}>
                  WhatsApp
                </a>
                <a className="aimee-btn-ghost" href={mailHref}>
                  Email
                </a>
                <a className="aimee-btn-ghost" href={CV_HREF}>
                  CV
                </a>
              </div>
            </div>
            <Centerpiece />
          </section>
        </main>
      </div>

      {/* ================= the proof ================= */}
      <section
        className="aimee-band aimee-band-blue aimee-section"
        data-reveal
        aria-labelledby="work-h"
      >
        <div className="aimee-wrap">
          <p className="aimee-eyebrow">
            <Spark size={12} />
            Open these first
          </p>
          <h2 className="aimee-display aimee-h2" id="work-h">
            Shipped, public, checkable
            <span className="aimee-dot">.</span>
          </h2>
          <p className="aimee-lead">
            Not a description of experience. Things a stranger can open and judge
            without taking my word for any of it.
          </p>

          <div className="aimee-work">
            {WORK.map((w) => (
              <a
                className="aimee-work-card"
                key={w.title}
                href={w.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <h3>{w.title}</h3>
                <p>{w.body}</p>
                <span className="aimee-work-meta">
                  <Spark size={11} />
                  {w.meta}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================= focus areas ================= */}
      <section
        className="aimee-band aimee-band-tint aimee-section"
        data-reveal
        aria-labelledby="focus-h"
      >
        <div className="aimee-wrap">
          <p className="aimee-eyebrow">
            <Spark size={12} />
            Where I would plug in
          </p>
          <h2 className="aimee-display aimee-h2" id="focus-h">
            What the first engineer actually carries
            <span className="aimee-dot">.</span>
          </h2>
          <p className="aimee-lead">
            Four things your post is asking for, answered in my own words.
          </p>

          <div className="aimee-grid">
            {FOCUS.map((f) => (
              <article className="aimee-card" key={f.title}>
                <h3>
                  <Spark size={11} />
                  {f.title}
                </h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= track record ================= */}
      <section
        className="aimee-band aimee-band-light aimee-section"
        data-reveal
        aria-labelledby="record-h"
      >
        <div className="aimee-wrap">
          <p className="aimee-eyebrow">
            <Spark size={12} />
            Track record
          </p>
          <h2 className="aimee-display aimee-h2" id="record-h">
            Where I have been
            <span className="aimee-dot">.</span>
          </h2>

          <div className="aimee-record">
            <div>
              {ROLES.map((r) => (
                <div className="aimee-role" key={r.what}>
                  <div className="aimee-role-head">
                    <strong>
                      {r.what}, {r.where}
                    </strong>
                    <span className="aimee-role-when">{r.when}</span>
                  </div>
                  <p>{r.body}</p>
                </div>
              ))}
            </div>

            <div>
              <div className="aimee-role">
                <div className="aimee-role-head">
                  <strong>B.Sc. Computer Science</strong>
                </div>
                <p>
                  Afeka College of Engineering. Assembly through .NET, operating
                  systems, data structures and algorithms.
                </p>
              </div>
              <div className="aimee-role">
                <div className="aimee-role-head">
                  <strong>DevOps workshop, Wix</strong>
                </div>
                <p>
                  Amazon EKS, Kubernetes, Terraform, microservices and scalable
                  deploys, hands on.
                </p>
              </div>
              <div className="aimee-stack">
                {[
                  "TypeScript",
                  "Python",
                  "Go",
                  "React",
                  "Next.js",
                  "Node",
                  "MCP",
                  "Temporal",
                  "AWS",
                  "Docker",
                  "Kubernetes",
                ].map((s) => (
                  <span className="aimee-chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= close ================= */}
      <section
        className="aimee-band aimee-mesh aimee-grain aimee-close"
        data-reveal
        aria-labelledby="close-h"
      >
        <div className="aimee-wrap">
          <h2 className="aimee-display" id="close-h">
            One message and we can find out
            <span className="aimee-dot">.</span>
          </h2>
          <p className="aimee-lead">
            You are hiring the person who builds the thing. Ask me anything about
            how any of the work above is put together.
          </p>
          <div className="aimee-cta-row">
            <a className="aimee-btn" href={waHref}>
              WhatsApp
            </a>
            <a className="aimee-btn-ghost" href={mailHref}>
              Email
            </a>
            <a className="aimee-btn-ghost" href={CV_HREF}>
              CV
            </a>
          </div>
        </div>
      </section>

      <footer className="aimee-foot">
        <div className="aimee-wrap aimee-foot-row">
          {/* Nominative use only, never claim affiliation. */}
          <span>Built by Bar Moshe. Not affiliated with or endorsed by Aimee.</span>
          <span>
            <a href="https://github.com/barmoshe">github.com/barmoshe</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
