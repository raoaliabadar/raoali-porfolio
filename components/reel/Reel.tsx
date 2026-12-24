import { career, contact, experience, identity, projects, reel, tools } from "@/src/content";
import { ReelClient } from "./ReelClient";

/**
 * THE DOT REEL. One red-orange dot drives a ~36 s GSAP timeline (lib/reel/engine.ts).
 * This file is the static markup; every word comes from src/content.ts.
 * "ı" (dotless i) marks the letters whose tittle is played by the dot.
 */

const dotless = (s: string) => s.replace("i", "ı");

/** Tiles of the wall in scene 9: Ali's skills, then his tools. */
const tiles = [
  ...career.skills.map((t) => ({ t, k: "Skill" })),
  ...tools.items.map((t) => ({ t: t.name, k: t.group })),
];

export function Reel() {
  const p1 = reel.project1;
  const p2 = reel.project2;
  const card = reel.reconcile.card;

  return (
    <>
      {/* Full text for screen readers and search engines; the reel itself is visual. */}
      <article className="sr-only">
        <h1>
          {identity.name}: {identity.role}
        </h1>
        <p>
          {reel.count.value} {reel.count.label}. {reel.craft.join(" ")}.
        </p>
        <h2>Work</h2>
        {projects.map((p) => (
          <section key={p.id}>
            <h3>
              {p.title} ({p.label})
            </h3>
            <p>{p.summary}</p>
          </section>
        ))}
        <h2>Experience</h2>
        {experience.map((e) => (
          <section key={e.role}>
            <h3>
              {e.role}, {e.period}
            </h3>
            <ul>
              {e.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
        ))}
        <h2>Education</h2>
        <ul>
          {career.education.map((ed) => (
            <li key={ed.title}>
              {ed.title}, {ed.school}, {ed.period}
            </li>
          ))}
        </ul>
        <h2>Skills</h2>
        <p>{career.skills.join(", ")}</p>
        <h2>Tools</h2>
        <p>{tools.items.map((t) => t.name).join(", ")}</p>
      </article>

      <div className="reel" id="reel" data-theme="light">
        <div className="r-bg" />
        <div className="r-cover" />
        <svg className="r-arc" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="49" pathLength="100" />
        </svg>
        <canvas className="r-fx r-fx-back" aria-hidden="true" />

        <div className="r-scenes">
          {/* 1 · count */}
          <section className="sc sc-center s1" aria-hidden="true">
            <div className="s1-zoom">
              <div className="hl hl-giant s1-num">
                <span className="ln">
                  {String(reel.count.value)}
                  <span className="plus">+</span>
                </span>
              </div>
              <p className="cap s1-cap">{reel.count.label}</p>
            </div>
          </section>

          {/* 2 · Hi */}
          <section className="sc sc-center s2" aria-hidden="true">
            <div className="hl hl-word s2-hi">
              <span className="ln">{dotless(reel.hello)}</span>
            </div>
          </section>

          {/* 3 · Hi, I'm Rao Ali Badar. */}
          <section className="sc s3" aria-hidden="true">
            <div className="hl hl-big s3-hl">
              <span className="ln s3-l1">{dotless(reel.intro[0])}</span>
              <span className="ln">
                {reel.intro[1]}
                <span className="stop">.</span>
              </span>
            </div>
          </section>

          {/* 4 · I balance the books. */}
          <section className="sc s4" aria-hidden="true">
            <div className="hl hl-big s4-hl">
              <span className="ln s4-l1">
                <span className="s4-outline">{reel.craft[0]}</span>
                <span className="s4-fill">{reel.craft[0]}</span>
              </span>
              <span className="ln">
                {reel.craft[1]}
                <span className="stop">.</span>
              </span>
            </div>
          </section>

          {/* 5 · project 1 */}
          <section className="sc s5" aria-hidden="true">
            <div className="split">
              <div className="txt">
                <p className="kick fade">
                  01 · {p1.label}
                </p>
                <div className="hl hl-mid s5-hl">
                  <span className="ln">{p1.title}</span>
                </div>
                <p className="desc fade">{p1.summary}</p>
                <p className="tools fade">{p1.tools.join(" · ")}</p>
              </div>
              <div className="vis s5-vis">
                <span className="guide gh g-top" />
                <span className="guide gh g-bot" />
                <span className="guide gv g-left" />
                <span className="guide gv g-right" />
                <div className="shot s5-shot">
                  <div className="mock pipe">
                    <div className="mock-bar">
                      <i />
                      <i />
                      <i />
                      <span>Client pipeline</span>
                    </div>
                    <div className="pipe-cols">
                      {["New", "Contacted", "Onboarding", "Active"].map((c, i) => (
                        <div className="pipe-col" key={c}>
                          <b>{c}</b>
                          {Array.from({ length: 4 - (i % 2) }).map((_, j) => (
                            <span className="pipe-card" key={j}>
                              <em />
                              <em />
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="s5-cover" />
                  <span className="s5-scan" />
                  <div className="lens">
                    <div className="lens-in">
                      <div className="mock flow">
                        <div className="mock-bar">
                          <i />
                          <i />
                          <i />
                          <span>Workflow automation</span>
                        </div>
                        <div className="flow-steps">
                          {p1.approach.map((a, i) => (
                            <div className="flow-step" key={a}>
                              <span className="flow-n">0{i + 1}</span>
                              <span>{a}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="lens-ring" />
                </div>
              </div>
            </div>
          </section>

          {/* 6 · project 2 */}
          <section className="sc s6" aria-hidden="true">
            <div className="split">
              <div className="txt">
                <p className="kick fade">
                  02 · {p2.label}
                </p>
                <div className="hl hl-mid s6-hl">
                  <span className="ln">{p2.title}</span>
                </div>
                <p className="desc fade">{p2.summary}</p>
                <p className="tools fade">{p2.tools.join(" · ")}</p>
              </div>
              <div className="vis s6-vis">
                <div className="poster po-a">
                  <span className="po-k">01</span>
                  <b>Invoice</b>
                  <span className="po-rows">
                    <em />
                    <em />
                    <em />
                    <em />
                  </span>
                  <span className="po-f">Prepared · checked · sent</span>
                </div>
                <div className="poster po-b">
                  <span className="po-k">02</span>
                  <b>Monthly cycle</b>
                  <span className="po-cal">
                    {Array.from({ length: 28 }).map((_, i) => (
                      <em key={i} className={i === 0 ? "on" : undefined} />
                    ))}
                  </span>
                  <span className="po-f">One billing date</span>
                </div>
                <div className="poster po-c">
                  <span className="po-k">03</span>
                  <b>Payments</b>
                  <span className="po-chips">
                    <em>Sent</em>
                    <em>Paid</em>
                    <em className="red">Overdue</em>
                  </span>
                  <span className="po-f">Billed vs paid, followed up</span>
                </div>
              </div>
            </div>
          </section>

          {/* 7 · toggle */}
          <section className="sc s7" aria-hidden="true">
            <span className="toggle" />
          </section>

          {/* 8 · reconcile card (scene 9 pulls back from it into the wall) */}
          <section className="sc s8 dark" aria-hidden="true">
            <div className="split">
              <div className="txt">
                <div className="hl hl-big s8-hl">
                  {reel.reconcile.lines.map((l) => (
                    <span className="ln" key={l}>
                      {l}
                    </span>
                  ))}
                </div>
              </div>
              <div className="vis s8-vis">
                <div className="wall">
                  {tiles.concat(tiles).map((t, i) => (
                    <div className="tile" key={i}>
                      <span className="tile-face">
                        <small>{t.k}</small>
                        <b>{t.t}</b>
                      </span>
                      <span className="tile-dot" />
                    </div>
                  ))}
                </div>
                <div className="ui">
                  <div className="ui-head">
                    <b>{card.title}</b>
                    <span>{card.tag}</span>
                  </div>
                  <div className="ui-bars">
                    <span className="ui-lbl">{card.bank}</span>
                    <span className="ui-bar">
                      <i className="ui-bank" />
                    </span>
                    <span className="ui-lbl">{card.ledger}</span>
                    <span className="ui-bar">
                      <i className="ui-ledger" />
                    </span>
                  </div>
                  <div className="ui-slider">
                    <span className="ui-lbl">
                      {card.slider} <b className="ui-matched">0 / {card.total}</b>
                    </span>
                    <span className="ui-track">
                      <i className="ui-fill" />
                    </span>
                    <span className="ui-lbl">
                      {card.difference} <b className="ui-diff">{card.startDifference.toLocaleString("en-US")}.00</b>
                    </span>
                  </div>
                  <div className="ui-chart">
                    <span className="ui-lbl">
                      {card.progress} <b className="ui-pct">0%</b>
                    </span>
                    <svg viewBox="0 0 300 90" preserveAspectRatio="none">
                      <polyline className="ui-grid" points="0,89 300,89" />
                      <polyline className="ui-line" points="" />
                    </svg>
                  </div>
                  <button className="ui-btn" type="button" tabIndex={-1}>
                    <span className="ui-btn-a">{card.button}</span>
                    <span className="ui-btn-b">{card.done} ✓</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* 9 · wall label */}
          <section className="sc sc-center s9 dark" aria-hidden="true">
            <div className="hl hl-mid s9-hl">
              <span className="ln">
                {reel.skills.value} {reel.skills.label}
                <span className="stop">.</span>
              </span>
            </div>
          </section>

          {/* Experience (Ali's CV, no employer names) */}
          <section className="sc sx dark" id="experience" aria-hidden="true">
            <div className="split split-x">
              <div className="txt">
                <div className="hl hl-big sx-hl">
                  <span className="ln">Experience</span>
                </div>
                <ul className="edu fade">
                  {career.education.map((ed) => (
                    <li key={ed.title}>
                      <b>{ed.title}</b>
                      <span>
                        {ed.school} · {ed.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="roles">
                {experience.map((e) => (
                  <div className="role fade" key={e.role}>
                    <span className="role-mark" />
                    <h3>{e.role}</h3>
                    <p className="role-when">
                      {e.period}
                      {e.location ? ` · ${e.location}` : ""}
                    </p>
                    <ul>
                      {e.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 10 · type that moves */}
          <section className="sc s10 dark" aria-hidden="true">
            <div className="hl hl-big s10-hl">
              <span className="ln">{reel.motion.lines[0]}</span>
              <span className="ln">
                {reel.motion.lines[1]}
                <span className="stop">.</span>
              </span>
            </div>
            <div className="words">
              <div className="hl hl-word word w-close">
                <span className="ln">
                  {reel.motion.words[0].slice(0, 2)}
                  <span className="ring-o">o</span>
                  {reel.motion.words[0].slice(3)}
                </span>
              </div>
              <div className="hl hl-word word w-bill">
                <span className="ln">{dotless(reel.motion.words[1])}</span>
              </div>
              <div className="hl hl-word word w-audit">
                <span className="ln">{dotless(reel.motion.words[2])}</span>
              </div>
              <div className="hl hl-word word w-send">
                <span className="ln">
                  {reel.motion.words[3]}
                  <span className="stop">.</span>
                </span>
              </div>
            </div>
            <svg className="ring-svg" aria-hidden="true">
              <circle className="ring-paint" />
            </svg>
            <svg className="cursor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 2l16 9.5-7 1.6 4.2 7.6-3 1.6-4.2-7.6L3 20z" />
            </svg>
          </section>

          {/* 11 · counter over the dot grid */}
          <section className="sc sc-center s11 dark" aria-hidden="true">
            <div className="s11-box">
              <div className="hl hl-giant s11-num">
                <span className="ln">
                  <span className="s11-val">0</span>
                </span>
              </div>
              <p className="cap s11-cap">{reel.grid.label}</p>
            </div>
          </section>

          {/* 12 · call to action */}
          <section className="sc s12 dark" id="about" aria-hidden="true">
            <div className="txt">
              <div className="hl hl-mid s12-a">
                <span className="ln">
                  {reel.grid.value} {reel.grid.label}
                </span>
              </div>
              <div className="hl hl-big s12-b">
                <span className="ln">{reel.cta[0]}</span>
                <span className="ln s12-last">
                  <span className="serif">{reel.cta[1]}</span>
                  <span className="stop">.</span>
                </span>
              </div>
              <svg className="uline" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 15 C 60 6, 120 20, 180 11 S 270 8, 297 13" pathLength="1" />
              </svg>
            </div>
          </section>

          {/* 13 · contact */}
          <section className="sc s13 dark" id="contact" aria-label="Contact">
            <div className="txt">
              <p className="kick fade">{identity.role}</p>
              <div className="hl hl-big s13-hl" aria-hidden="true">
                <span className="ln">{identity.shortName}</span>
                <span className="ln">
                  Badar<span className="stop">.</span>
                </span>
              </div>
              <h2 className="sr-only">Contact {identity.name}</h2>
              <ul className="links">
                {identity.emails.map((e) => (
                  <li key={e}>
                    <a href={`mailto:${e}`}>{e}</a>
                  </li>
                ))}
                {identity.phones.map((p) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`}>{p.label}</a>
                  </li>
                ))}
                {contact.socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <canvas className="r-fx r-fx-front" aria-hidden="true" />
        <div className="dot" aria-hidden="true">
          <span className="dot-l dot-c">{p1.letter}</span>
          <span className="dot-l dot-b">{p2.letter}</span>
        </div>

        <nav className="r-nav" aria-label="Scenes">
          <a href="#work" data-jump="work">
            Work
          </a>
          <a href="#about" data-jump="about">
            About
          </a>
          <a href="#experience" data-jump="experience">
            Experience
          </a>
          <a href="#contact" data-jump="contact">
            Contact
          </a>
        </nav>
        <div className="r-ctrl">
          <button type="button" className="r-play" aria-label="Pause" aria-pressed="false">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path className="i-pause" d="M4 3h3v10H4zM9 3h3v10H9z" />
              <path className="i-play" d="M4 2.5l9 5.5-9 5.5z" />
            </svg>
          </button>
          <span className="r-hint">Scroll, swipe or use the arrow keys</span>
        </div>
        <div className="r-prog" aria-hidden="true">
          <i />
        </div>
      </div>
      <ReelClient />
    </>
  );
}
