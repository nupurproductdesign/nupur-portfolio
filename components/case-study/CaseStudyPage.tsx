import Link from "next/link";
import type { CaseStudy } from "@/lib/content";
import { CASE_CONTENT, type Block, type IconName, type Journey, type Shot, type Tour, type Flow, type FlowScreen } from "@/lib/case-studies";
import {
  CheckCircle, MinusCircle, ChatsCircle, Compass, HandTap, Handshake, LinkSimple, MagnifyingGlass, PaperPlaneTilt, Table, UserCircle, UsersThree,
} from "@phosphor-icons/react/ssr";

// Phosphor icons (server-rendered), looked up by the names used in lib/case-studies.ts
const ICONS = { ChatsCircle, Compass, HandTap, Handshake, LinkSimple, MagnifyingGlass, PaperPlaneTilt, Table, UserCircle, UsersThree };
function Icon({ name, weight = "regular" }: { name?: IconName; weight?: "regular" | "duotone" | "fill" }) {
  if (!name) return null;
  const C = ICONS[name];
  return <C size="1em" weight={weight} aria-hidden="true" />;
}
import ThumbVideo from "@/components/ThumbVideo";
import InView from "@/components/InView";

// A case study page: the gallery's dot-grid canvas with one big Figma frame (80vw) that reads like a page.
// Copy lives in lib/case-studies.ts (word for word from Nupur's doc). Images are dashed placeholders until they arrive.
// live site (Vercel production): the domain opens straight onto case study 1 (see next.config.ts), so the links back
// to the gallery are hidden. Previews and localhost keep them.
const liveCaseOnly = process.env.VERCEL_ENV === "production";

export default function CaseStudyPage({ study }: { study: CaseStudy }) {
  const back = `/#work/${study.slug}`; // the gallery reopens on this case study's frame, without the intro
  const c = study.slug ? CASE_CONTENT[study.slug] : undefined;
  const title = c?.title ?? study.title;
  return (
    <div className="cs-root">
      <header className="cs-crumb">
        {liveCaseOnly ? (
          // live site: this page is the whole site, so there's nowhere to go back to
          <span className="cs-here">Nupur Gidhi</span>
        ) : (
          <>
            {/* "Nupur Gidhi" goes back to the room's doorway view, without the intro */}
            <Link href="/#room">Nupur Gidhi</Link>
            <span aria-hidden="true">/</span>
            <Link href={back}>Work</Link>
            <span aria-hidden="true">/</span>
            <span className="cs-here">{study.org}</span>
          </>
        )}
      </header>

      <main className="cs-wrap">
        <span className="cs-name">{study.org} / {title}</span>
        {/* the page is a selected Figma frame: blue outline, corner handles and size tag, like the gallery's frames */}
        <article className="cs-frame is-sel">
          <i className="cs-hdl tl" aria-hidden="true" /><i className="cs-hdl tr" aria-hidden="true" />
          <i className="cs-hdl bl" aria-hidden="true" /><i className="cs-hdl br" aria-hidden="true" />
          <span className="cs-size" aria-hidden="true">Hug × Hug</span>

          {/* Cover */}
          <section className="cs-cover">
            <span className="cs-status label">{c?.eyebrow ?? study.org} · {study.status}</span>
            <h1>{title}</h1>
            {c && <p className="cs-sub">{c.subtitle}</p>}
            {c?.hero ? <ThumbVideo {...c.hero} className="cs-hero" /> : <Visual label="Hero visual" hero />}
          </section>

          {c ? (
            <>
              {/* Meta */}
              <section className="cs-meta" aria-label="Project details">
                {c.meta.map((m) => (
                  <div key={m.k}>
                    <span className="label">{m.k}</span>
                    <span className="cs-meta-v">{m.v.map((line) => <span key={line}>{line}</span>)}</span>
                  </div>
                ))}
              </section>
              <p className="cs-own">{c.ownership}</p>

              {c.parts.map((part, i) =>
                part.split ? (
                  // two columns: each flow is a row with its heading + text on the left and its visual on the right
                  <section className="cs-part is-split" key={i}>
                    {part.eyebrow && <span className="cs-eyebrow label">{part.eyebrow}</span>}
                    {[{ heading: part.heading, blocks: part.blocks ?? [] }, ...(part.subs ?? [])].map((row, j) => (
                      <div className="cs-split" key={j}>
                        <div className="cs-split-text">
                          {row.heading && <h2>{row.heading}</h2>}
                          <Blocks blocks={row.blocks.filter((b) => b.kind !== "visual")} />
                        </div>
                        <div className="cs-split-media">
                          <Blocks blocks={row.blocks.filter((b) => b.kind === "visual")} />
                        </div>
                      </div>
                    ))}
                  </section>
                ) : (
                  <section className={`cs-part${part.muted ? " is-muted" : ""}`} key={i}>
                    {part.eyebrow && <span className="cs-eyebrow label">{part.eyebrow}</span>}
                    {part.heading && <h2>{part.heading}</h2>}
                    <Blocks blocks={part.blocks} />
                    {part.subs?.map((s) => (
                      <div className="cs-sub-part" key={s.heading}>
                        <h2>{s.heading}</h2>
                        <Blocks blocks={s.blocks} />
                      </div>
                    ))}
                  </section>
                ),
              )}
            </>
          ) : (
            <p className="cs-tbd">Case study coming soon.</p>
          )}
        </article>
      </main>

      {!liveCaseOnly && (
        <nav className="cs-bar" aria-label="Case study">
          <Link href={back}>← Back to Work</Link>
        </nav>
      )}
    </div>
  );
}

function Blocks({ blocks = [] }: { blocks?: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "p":
            return <p key={i}>{b.text}</p>;
          case "lead":
            return <p key={i} className="cs-lead">{b.text}</p>;
          case "visual":
            return b.shots ? <Shots key={i} label={b.label} shots={b.shots} /> : <Visual key={i} label={b.label} note={b.note} wide={b.wide} />;
          case "stats":
            return (
              <dl key={i} className="cs-stats" style={{ "--n": b.items.length } as React.CSSProperties}>
                {b.items.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            );
          case "table":
            return (
              <table key={i} className="cs-table">
                <thead>
                  <tr>{b.head.map((h) => <th key={h} scope="col" className="label">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {b.rows.map(([a, c]) => (
                    <tr key={a}><td>{a}</td><td>{c}</td></tr>
                  ))}
                </tbody>
              </table>
            );
          case "beforeAfter":
            return <BeforeAfter key={i} before={b.before} after={b.after} />;
          case "products":
            return (
              <div key={i} className="cs-products">
                {b.items.map((p) => (
                  <div key={p.name}>
                    {p.icon && <span className="cs-prod-ico"><Icon name={p.icon} weight="duotone" /></span>}
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                  </div>
                ))}
              </div>
            );
        }
      })}
    </>
  );
}

// Before/after diagram: the same three-step journey, first run by the LehLah team, then by creators themselves.
function BeforeAfter({ before, after }: { before: Journey; after: Journey }) {
  const row = (tag: string, j: Journey, cls: string, weight: "regular" | "duotone") => (
    <figure className={`cs-ba-row ${cls}`}>
      <figcaption>
        <span className="cs-ba-tag">{tag}</span>
        <span className="cs-ba-who"><Icon name={j.whoIcon} />Driven by {j.who}</span>
      </figcaption>
      <ol>
        {j.steps.map((step) => (
          <li key={step.text}>
            {/* icon chip, then the step as a heading with an optional line on how it was done */}
            <span className="cs-ba-ico"><Icon name={step.icon} weight={weight} /></span>
            <span className="cs-ba-txt">
              <strong>{step.text}</strong>
              {step.sub && <span className="cs-ba-sub">{step.sub}</span>}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
  return (
    <div className="cs-ba">
      {row("Before", before, "is-before", "regular")}
      {row("After", after, "is-after", "duotone")}
    </div>
  );
}

// Real app screens shown inside a phone mockup on a soft panel: one, or two side by side (e.g. before/after) with
// captions. Long screens auto-scroll top → bottom → top inside the phone so the whole screen is seen, while the
// app's bottom tab bar (`nav`) stays fixed.
function Shots({ label, shots }: { label: string; shots: Shot[] }) {
  return (
    <Wrap className="cs-shots" style={{ "--n": shots.length } as React.CSSProperties} reveal={shots.some((s) => notesOf(s))}>
      {shots.map((s) => { const notes = notesOf(s); return (
        <figure key={s.src} className={notes ? `has-notes notes-${notes[0].side}` : undefined}>
          {s.caption && <figcaption className="label">{s.caption}</figcaption>}
          {s.title && <p className="cs-shot-title">{s.title}</p>}
          {/* the same iPhone 14 Pro frame as the thumbnail clip (exported from the portfolio Figma, screen cut out),
              drawn over the screen so its bezel, island and shadow sit on top */}
          <div className="cs-phone">
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative device frame */}
            <img className="cs-phone-frame" src="/work/campaign-management/iphone-frame.png" alt="" aria-hidden="true" />
            {s.notes && <Notes notes={s.notes} />}
            {/* uid: two flows in one panel need their own keyframe names */}
            {s.flow ? <FlowScreens flow={s.flow} label={label} uid={label + (s.caption ?? "")} /> : (
            <div className="cs-phone-screen">
              {/* the status bar (top) and tab bar (nav) stay put; only the content between them scrolls, like the real app */}
              {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
              {s.top && <img className="cs-phone-bar" src={s.top} alt="" loading="lazy" />}
              <div className="cs-phone-scroll">
                {s.tour ? (
                  <TourContent src={s.src} alt={s.caption ? `${label}: ${s.caption}` : label} tour={s.tour} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element -- static screenshots, sized by CSS
                  <img src={s.src} alt={s.caption ? `${label}: ${s.caption}` : label} loading="lazy" />
                )}
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
              {s.nav && <img className="cs-phone-bar" src={s.nav} alt="" loading="lazy" />}
            </div>
            )}
          </div>
          {s.points && (
            // trade-offs under the phone: a minus for what it cost, a tick for what it gained
            <ul className="cs-shot-points">
              {s.points.map((pt) => (
                <li key={pt.text} className={pt.ok ? "is-ok" : undefined}>
                  {pt.ok ? <CheckCircle size="1.15em" aria-label="Gain" /> : <MinusCircle size="1.15em" aria-label="Cost" />}
                  {pt.text}
                </li>
              ))}
            </ul>
          )}
          {notes && (
            <ol className="cs-notes-list">
              {notes.map((n) => <li key={n.title}><strong>{n.title}</strong><span>{n.text}</span></li>)}
            </ol>
          )}
        </figure>
      ); })}
    </Wrap>
  );
}

// a shot's callouts: its own, or (for a tap-through) the first screen's, which sets the side and the narrow-layout list
// a tap-through's callouts, from all its screens; a title repeated on later screens is listed once (narrow layout)
const notesOf = (s: Shot) => {
  if (s.notes) return s.notes;
  const all = s.flow?.screens.flatMap((sc) => sc.notes ?? []) ?? [];
  const unique = all.filter((n, i) => all.findIndex((m) => m.title === n.title) === i);
  return unique.length ? unique : undefined;
};

// the annotated panel plays its callouts in when scrolled into view; other panels are a plain div
function Wrap({ reveal, className, style, children }: { reveal: boolean; className: string; style: React.CSSProperties; children: React.ReactNode }) {
  return reveal ? <InView className={className} style={style}>{children}</InView> : <div className={className} style={style}>{children}</div>;
}

// Callouts around a phone: a numbered dot on the screen, a dotted leader line, and a label with a heading and a line
// of text. Screen % → phone % using the frame's measured screen rect (left 19.04%, top 7.08%, 62.32% × 76.72%).
function Notes({ notes }: { notes: import("@/lib/case-studies").Note[] }) {
  return (
    <>
      {notes.map((n, i) => {
        const px = 19.04 + (n.x * 62.32) / 100;
        const py = 7.08 + (n.y * 76.72) / 100;
        const ring = n.ring && {
          left: `${19.04 + ((n.ring.x - n.ring.w / 2) * 62.32) / 100}%`, top: `${7.08 + ((n.ring.y - n.ring.h / 2) * 76.72) / 100}%`,
          width: `${(n.ring.w * 62.32) / 100}%`, height: `${(n.ring.h * 76.72) / 100}%`,
        };
        return (
          <div key={n.title} className="cs-note-wrap">
          {ring && <span className="cs-note-ring" style={{ ...ring, "--i": i } as React.CSSProperties} aria-hidden="true" />}
          <div className={`cs-note is-${n.side}`} data-i={i} style={{ "--px": `${px}%`, "--py": `${py}%`, "--i": i } as React.CSSProperties}>
            <span className="cs-note-dot" aria-hidden="true">{i + 1}</span>
            <span className="cs-note-line" aria-hidden="true" />
            <span className="cs-note-card">
              <strong>{n.title}</strong>
              <span>{n.text}</span>
            </span>
          </div>
          </div>
        );
      })}
    </>
  );
}

// Guided scroll: the screen content (image + highlight boxes, which move with it) scrolls only as far as needed to show
// the last box, while each box lights up in turn (outline + Figma-style name tag). One 12s loop, 3s per box.
const SCREEN_H = (390 * 2462.1) / 1128.8; // the phone screen's height in the same px as a 390-wide screenshot
function TourContent({ src, alt, tour }: { src: string; alt: string; tour: Tour }) {
  const visible = SCREEN_H - tour.topH - tour.navH;
  const lastBottom = Math.max(...tour.steps.map((st) => st.box[3]));
  const max = Math.max(0, Math.min(tour.contentH - visible, lastBottom + 8 - visible)); // px to scroll for the last box
  return (
    <div className="cs-tour" style={{ "--tour-max": `${(-max / tour.contentH) * 100}%`, "--n": tour.steps.length } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
      <img src={src} alt={alt} loading="lazy" />
      {tour.steps.map((st, i) => {
        const [x1, y1, x2, y2] = st.box;
        return (
          <span key={st.label} className="cs-tour-box" aria-hidden="true" style={{
            left: `${(x1 / 390) * 100}%`, top: `${(y1 / tour.contentH) * 100}%`,
            width: `${((x2 - x1) / 390) * 100}%`, height: `${((y2 - y1) / tour.contentH) * 100}%`, "--i": i,
          } as React.CSSProperties}>
            <span className="cs-tour-tag">{st.label}</span>
          </span>
        );
      })}
    </div>
  );
}

// Tap-through: full screens stacked in the phone; each fades in for its own slot of the loop (screens can have different
// lengths), a touch ripple taps the next thing just before each switch, and a `scroll` screen glides from top to
// bottom under its fixed status bar. Keyframes are generated per flow, since their % stops depend on the timings.
// how far down a held screen sits: `at` (0 = top, 100 = end), or the end for `bottom`
const posOf = (sc: FlowScreen) => sc.at ?? (sc.bottom ? 100 : 0);

function FlowScreens({ flow, label, uid = label }: { flow: Flow; label: string; uid?: string }) {
  const id = "f" + uid.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const loop = flow.screens.reduce((t, sc) => t + sc.secs, 0);
  const pc = (sec: number) => `${((sec / loop) * 100).toFixed(2)}%`;
  let t = 0;
  const css: string[] = [];
  const slots = flow.screens.map((sc, i) => {
    const a = t, b = t + sc.secs;
    t = b;
    const fade = 0.35;
    // first screen is visible at 0 and fades in again at the very end, so the loop joins up
    css.push(i === 0
      ? `@keyframes ${id}-s${i}{0%,${pc(b)}{opacity:1}${pc(b + fade)},${pc(loop - fade)}{opacity:0}100%{opacity:1}}`
      // the last screen fades out over the final `fade` seconds while the first fades back in
      : `@keyframes ${id}-s${i}{0%,${pc(a)}{opacity:0}${pc(a + fade)},${pc(Math.min(b, loop - fade))}{opacity:1}${pc(Math.min(b + fade, loop))},100%{opacity:0}}`);
    // a scroll normally pauses 1s at the top and 1.2s at the bottom; between two held copies of the same screen (whose
    // callouts mark those pauses) it starts and ends right at the hand-offs, so each callout lines up with the motion
    const prev = flow.screens[i - 1], next = flow.screens[i + 1];
    // it glides from the held screen before it to the one after (their `at`), or top to bottom on its own
    const lead = prev?.src === sc.src ? 0.1 : 1, tail = next?.src === sc.src ? 0 : 1.2;
    const from = prev?.src === sc.src ? posOf(prev) : 0, to = next?.src === sc.src ? posOf(next) : 100;
    if (sc.scroll) css.push(`@keyframes ${id}-sc${i}{0%,${pc(a + lead)}{object-position:50% ${from}%}${pc(b - tail)},100%{object-position:50% ${to}%}}`);
    const tap = flow.taps[i];
    if (tap) {
      const k = b - 0.55; // the tap lands just before the switch
      css.push(`@keyframes ${id}-t${i}{0%,${pc(k - 0.15)}{opacity:0;transform:scale(1.25)}${pc(k)}{opacity:1;transform:scale(1)}${pc(k + 0.18)}{transform:scale(.85)}${pc(k + 0.35)}{opacity:1;transform:scale(.95)}${pc(k + 0.6)},100%{opacity:0;transform:scale(.95)}}`);
      css.push(`@keyframes ${id}-r${i}{0%,${pc(k)}{opacity:0;transform:scale(1)}${pc(k + 0.08)}{opacity:.9}${pc(k + 0.6)},100%{opacity:0;transform:scale(2.6)}}`);
    }
    return { sc, i, tap };
  });
  return (
    <>
      <style>{css.join("\n")}</style>
      <div className="cs-phone-screen cs-flow">
        {slots.map(({ sc, i }) => (
          <div key={i} className="cs-flow-screen" style={{ animation: `${id}-s${i} ${loop}s linear infinite` }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
            {sc.top && <img className="cs-phone-bar" src={sc.top} alt="" loading="lazy" />}
            <div className="cs-flow-body">
              {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
              <img src={sc.src} alt={`${label}: ${sc.alt}`} loading="lazy"
                style={sc.scroll ? { animation: `${id}-sc${i} ${loop}s cubic-bezier(.45,0,.55,1) infinite` } : posOf(sc) ? { objectPosition: `50% ${posOf(sc)}%` } : undefined} />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
            {sc.nav && <img className="cs-phone-bar" src={sc.nav} alt="" loading="lazy" />}
          </div>
        ))}
      </div>
      {slots.filter((s) => s.tap).map(({ i, tap }) => (
        // touch ripple: a soft dot presses on the target, a ring spreads out, then the screen changes
        <span key={i} className="cs-flow-tap" aria-hidden="true"
          style={{ "--px": `${19.04 + (tap![0] * 62.32) / 100}%`, "--py": `${7.08 + (tap![1] * 76.72) / 100}%`,
            animation: `${id}-t${i} ${loop}s ease infinite`, "--ring": `${id}-r${i} ${loop}s ease-out infinite` } as React.CSSProperties} />
      ))}
      {slots.filter((s) => s.sc.notes).map(({ sc, i }) => (
        // this screen's callouts fade in and out with it (same keyframes as the screen)
        <div key={`n${i}`} className="cs-flow-notes" style={{ animation: `${id}-s${i} ${loop}s linear infinite` }}>
          <Notes notes={sc.notes!} />
        </div>
      ))}
    </>
  );
}

// A grey dashed box standing in for an image/GIF that hasn't been added yet. `note` is the brief for it.
function Visual({ label, note, hero, wide }: { label: string; note?: string; hero?: boolean; wide?: boolean }) {
  return (
    <div className={`cs-ph${hero ? " cs-ph-hero" : wide ? " cs-ph-wide" : " cs-ph-image"}`}>
      <span>{label}</span>
      {note && <small>{note}</small>}
    </div>
  );
}
