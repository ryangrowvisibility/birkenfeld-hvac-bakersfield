import Image from "next/image";

const PHONE_RAW = "(661) 278-0925";
const PHONE_HREF = "tel:+16612780925";
const ADDRESS = "13117 Birkenfeld Ave, Bakersfield, CA 93314";
const MAPS_EMBED =
  "https://www.google.com/maps?q=13117+Birkenfeld+Ave,+Bakersfield,+CA+93314&output=embed";

const PHOTOS = [
  "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepqX6A_6G0FUbsz1d2N_H8wJn0N4g6j3u3iKwiCS0ieaFNxq3b509MM1PwckfSyJff-A5G8mRHFKAq2KW7eR6Hue5P4gJCVowK4ZW3z9oPtSbmGNt2lBQDaxNNq-zaNJeyLyIH4N6nQ_HO5=w800-h600",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEH_axp75p0n6ytsWv3t2_wu4LjGsT8POjM_lUylj9q5nkleRvhaOYWEK4H4gP14cveqaQYIRNaWn6C5g--N0oLFQONFX65szdpNpP7j9n0IU_H35sX_Cmj27jcXSkubZaxlVoE=w800-h600",
];

const services = [
  {
    code: "01 / AC-INSTALL",
    title: "AC Installation",
    body:
      "Full residential AC system installation. Calibrated on the day to push max cooling out while keeping the electric bill from spiking.",
    note: "Drop-in · Change-out",
  },
  {
    code: "02 / HVAC-REPAIR",
    title: "Repair Service",
    body:
      "Diagnostic and repair on AC and heating systems. If it won't start or won't hold — we find the fault and fix it.",
    note: "Same-day · 24 hrs",
  },
  {
    code: "03 / CALIBRATE",
    title: "Efficiency Calibration",
    body:
      "System tuning to cut electrical strain during Bakersfield peak summer load. Steady cool, lower draw.",
    note: "Tune-up · Summer-ready",
  },
];

const specs = [
  { k: "STATUS", v: "OPEN 24HR", tone: "hi-vis" },
  { k: "AREA", v: "NW BAKERSFIELD", tone: "paper" },
  { k: "REVIEW", v: "5★ / 1", tone: "cool" },
  { k: "DISPATCH", v: "(661) 278-0925", tone: "alarm" },
];

export default function Home() {
  return (
    <main className="min-h-[100dvh] bg-ink text-paper selection:bg-hi-vis/30 selection:text-ink">
      <div className="hazard h-2 w-full" aria-hidden />

      <header className="border-b border-rule">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center bg-hi-vis text-ink">
              <span className="font-display text-xl leading-none">B</span>
            </span>
            <span>
              <span className="block font-display text-xl leading-none tracking-tight text-paper">
                BIRKENFELD HVAC
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.28em] text-paper/55">
                Bakersfield · Dispatch 24/7
              </span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            <a href="#scope" className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/70 hover:text-hi-vis">Scope</a>
            <a href="#spec" className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/70 hover:text-hi-vis">Spec</a>
            <a href="#voice" className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/70 hover:text-hi-vis">Voice</a>
            <a href="#dispatch" className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/70 hover:text-hi-vis">Dispatch</a>
          </nav>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 bg-hi-vis px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ink transition-transform active:scale-[0.97]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-alarm pulse-dot" />
            {PHONE_RAW}
          </a>
        </div>
      </header>

      <section className="border-b border-rule bg-charcoal py-3">
        <div className="mx-auto max-w-full overflow-hidden">
          <div className="ticker-track flex w-max gap-12 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.28em] text-paper/85">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-12">
                <span className="flex items-center gap-2 text-hi-vis">
                  <span className="h-2 w-2 rounded-full bg-hi-vis pulse-dot" /> DISPATCH LIVE
                </span>
                <span>NW BAKERSFIELD</span>
                <span className="text-paper/40">·</span>
                <span>24-HOUR AC + HEAT</span>
                <span className="text-paper/40">·</span>
                <span>CALIBRATED FOR VALLEY HEAT</span>
                <span className="text-paper/40">·</span>
                <span>CALL {PHONE_RAW}</span>
                <span className="text-paper/40">·</span>
                <span>ENERGY-EFFICIENT INSTALL</span>
                <span className="text-paper/40">·</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="top" className="relative overflow-hidden border-b border-rule">
        <div className="absolute inset-0 scan-grid opacity-50" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl grid-cols-12 gap-8 px-6 py-20 md:px-10 md:py-28 lg:py-32">
          <div className="col-span-12 lg:col-span-8">
            <div className="rise inline-flex items-center gap-2 border border-paper/20 bg-charcoal/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.28em] text-paper/80">
              <span className="h-2 w-2 rounded-full bg-hi-vis pulse-dot" />
              Truck available · Bakersfield NW
            </div>
            <h1 className="rise mt-7 font-display text-[4rem] leading-[0.88] tracking-[-0.015em] text-paper md:text-[7rem] lg:text-[9rem]">
              IF YOUR AC
              <br />
              QUITS BY
              <br />
              <span className="text-hi-vis">NOON — WE</span>
              <br />
              ROLL BY 1.
            </h1>
            <p className="rise mt-10 max-w-2xl font-sans text-lg leading-relaxed text-paper/80 md:text-xl">
              Birkenfeld HVAC runs 24 hours out of northwest Bakersfield. AC install, repair, and calibration done
              right the first day — so the electric bill stays flat and the house stays cold when it's 108 outside.
            </p>
            <div className="rise mt-10 flex flex-wrap items-center gap-3">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-3 bg-hi-vis px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.22em] text-ink transition-transform active:scale-[0.97]"
              >
                <span className="h-2 w-2 rounded-full bg-alarm pulse-dot" />
                Dispatch now — {PHONE_RAW}
              </a>
              <a
                href="#scope"
                className="inline-flex items-center gap-3 border border-paper/30 px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.22em] text-paper transition-colors hover:border-hi-vis hover:text-hi-vis"
              >
                Scope of work
              </a>
            </div>
          </div>

          <aside className="col-span-12 lg:col-span-4">
            <div className="relative border border-paper/20 bg-charcoal">
              <div className="flex items-center justify-between border-b border-paper/10 px-5 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-paper/70">
                  Dispatch card · 0001
                </p>
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-hi-vis">
                  <span className="h-1.5 w-1.5 rounded-full bg-hi-vis pulse-dot" /> LIVE
                </span>
              </div>
              <dl className="divide-y divide-paper/10">
                {specs.map((s) => {
                  const toneClass =
                    s.tone === "hi-vis"
                      ? "text-hi-vis"
                      : s.tone === "alarm"
                      ? "text-alarm"
                      : s.tone === "cool"
                      ? "text-cool"
                      : "text-paper";
                  return (
                    <div key={s.k} className="flex items-center justify-between px-5 py-3">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.28em] text-paper/55">{s.k}</dt>
                      <dd className={`font-display text-xl leading-none ${toneClass}`}>{s.v}</dd>
                    </div>
                  );
                })}
              </dl>
              <div className="border-t border-paper/10 bg-ink p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/55">Tagline</p>
                <p className="mt-2 font-display text-xl leading-tight text-hi-vis">
                  PRECISION INSTALL · MAX COOL · MIN WATTS
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="scope" className="border-b border-rule">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid grid-cols-12 items-end gap-6">
            <div className="col-span-12 lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-hi-vis">/ SCOPE</p>
              <h2 className="mt-4 font-display text-5xl leading-[0.9] tracking-tight md:text-7xl">
                THREE JOBS.
                <br />
                <span className="text-hi-vis">DONE COLD.</span>
              </h2>
            </div>
            <p className="col-span-12 max-w-md font-sans text-[17px] leading-relaxed text-paper/80 lg:col-span-5 lg:col-start-8">
              Everything below is handled by the same crew. Same day when we can. Same standard every time.
            </p>
          </div>

          <ol className="mt-14 grid grid-cols-1 gap-px bg-rule md:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.code} className="relative flex flex-col bg-ink p-8 md:p-10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-hi-vis">{s.code}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/50">{s.note}</span>
                </div>
                <h3 className="mt-8 font-display text-3xl leading-tight tracking-tight text-paper md:text-4xl">
                  {s.title}
                </h3>
                <p className="mt-5 font-sans text-[15px] leading-relaxed text-paper/80">{s.body}</p>
                <div className="mt-10 flex items-center gap-3 text-paper/45">
                  <span className="h-px w-12 bg-current" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em]">{`Step 0${i + 1}`}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="spec" className="border-b border-rule bg-charcoal">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-12 lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-hi-vis">/ FIELD</p>
              <h2 className="mt-4 font-display text-5xl leading-[0.9] tracking-tight text-paper md:text-7xl">
                TRUCKS IN THE
                <br />
                <span className="text-hi-vis">VALLEY HEAT.</span>
              </h2>
              <p className="mt-6 max-w-md font-sans text-[15px] leading-relaxed text-paper/75">
                Same crew, same truck, same install every call. Photos from jobsites across northwest Bakersfield.
              </p>

              <ul className="mt-10 space-y-4 font-mono text-[12px] uppercase tracking-[0.14em] text-paper/85">
                <li className="flex items-start gap-3 border-l-2 border-hi-vis pl-4">
                  PUNCTUAL · PRO · IN AND OUT IN UNDER 2 HOURS
                </li>
                <li className="flex items-start gap-3 border-l-2 border-hi-vis pl-4">
                  HOMEOWNER SAID THE HOUSE FELT AMAZING IMMEDIATELY
                </li>
                <li className="flex items-start gap-3 border-l-2 border-hi-vis pl-4">
                  ENERGY-EFFICIENT TUNE MATTERS MORE THAN BRAND NAME
                </li>
              </ul>
            </div>

            <div className="col-span-12 grid grid-cols-1 gap-5 lg:col-span-7 md:grid-cols-2">
              {PHOTOS.map((url, i) => (
                <div key={i} className="relative aspect-[4/5] border border-paper/15 bg-ink">
                  <Image
                    src={url}
                    alt={`Birkenfeld HVAC jobsite photo ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover grayscale contrast-110"
                  />
                  <div className="absolute left-3 top-3 bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-hi-vis">
                    FIELD · 00{i + 1}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/85">
                    BAKERSFIELD · NW
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="voice" className="border-b border-rule">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-12 lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-hi-vis">/ VOICE</p>
              <h2 className="mt-4 font-display text-5xl leading-[0.9] tracking-tight md:text-6xl">
                ONE REVIEW.
                <br />
                <span className="text-hi-vis">ONE FIVE.</span>
              </h2>
              <p className="mt-6 max-w-sm font-sans text-[15px] leading-relaxed text-paper/75">
                New listing. First review, a clean five. What the customer said, in their own words.
              </p>
            </div>

            <div className="col-span-12 lg:col-span-8">
              <figure className="border border-paper/15 bg-charcoal p-10 md:p-14">
                <blockquote className="font-display text-3xl leading-tight text-paper md:text-[2.75rem] md:leading-[1.12]">
                  <span className="text-hi-vis">“</span>
                  NEW AC INSTALLED. HOUSE FELT AMAZING IMMEDIATELY. TECHS ARRIVED ON TIME, FINISHED THE JOB IN UNDER TWO HOURS, LEFT ME COMPLETELY SATISFIED.
                  <span className="text-hi-vis">”</span>
                </blockquote>
                <figcaption className="mt-10 flex items-center justify-between border-t border-paper/15 pt-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/75">
                    — Bakersfield homeowner · Google review
                  </span>
                  <span className="flex items-center gap-1 text-hi-vis">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                        <path d="M12 2l2.95 6.35 7.05.67-5.3 4.79 1.6 6.89L12 17.35 5.7 20.7l1.6-6.89L2 9.02l7.05-.67L12 2z" />
                      </svg>
                    ))}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section id="dispatch" className="border-b border-rule bg-charcoal">
        <div className="mx-auto grid max-w-7xl grid-cols-12 gap-10 px-6 py-24 md:px-10 md:py-32">
          <div className="col-span-12 lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-hi-vis">/ DISPATCH</p>
            <h2 className="mt-4 font-display text-5xl leading-[0.9] tracking-tight md:text-7xl">
              CALL THE
              <br />
              <span className="text-hi-vis">TRUCK.</span>
            </h2>
            <a
              href={PHONE_HREF}
              className="mt-10 inline-flex items-center gap-4 border-b-2 border-hi-vis pb-3 font-display text-5xl text-paper transition-colors hover:text-hi-vis md:text-7xl"
            >
              <span className="h-3 w-3 rounded-full bg-alarm pulse-dot" aria-hidden />
              {PHONE_RAW}
            </a>
            <p className="mt-8 max-w-lg font-sans text-[17px] leading-relaxed text-paper/75">
              Dispatch picks up 24 hours a day. If we can't roll the same hour, we'll tell you the same hour when we
              can. No babysitting, no voicemail roulette.
            </p>

            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-paper/15 pt-8">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/55">Shop address</dt>
                <dd className="mt-2 font-display text-xl leading-tight">{ADDRESS}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/55">Hours</dt>
                <dd className="mt-2 font-display text-xl leading-tight text-hi-vis">24 / 7 / 365</dd>
              </div>
            </dl>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div className="border border-paper/20 bg-ink p-2">
              <iframe
                src={MAPS_EMBED}
                width="100%"
                height="500"
                loading="lazy"
                title="Birkenfeld HVAC — Bakersfield location"
                className="block w-full"
                style={{ border: 0, filter: "grayscale(70%) contrast(1.05) invert(0.92)" }}
              />
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/55">
              NORTHWEST BAKERSFIELD · 93314
            </p>
          </div>
        </div>
        <div className="hazard h-2 w-full" aria-hidden />
      </section>

      <footer className="bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-12 gap-10 px-6 py-14 md:px-10">
          <div className="col-span-12 md:col-span-6">
            <p className="font-display text-4xl leading-none tracking-tight">BIRKENFELD HVAC</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-hi-vis">
              Bakersfield · 24-hour dispatch
            </p>
            <p className="mt-6 max-w-sm font-sans text-[15px] leading-relaxed text-paper/75">
              Residential AC installation and repair out of northwest Bakersfield. Calibrated for the Central Valley
              summer. If the house is warm, make the call.
            </p>
          </div>
          <div className="col-span-6 md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-hi-vis/80">CALL</p>
            <a href={PHONE_HREF} className="mt-2 block text-lg font-bold hover:text-hi-vis">{PHONE_RAW}</a>
          </div>
          <div className="col-span-6 md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-hi-vis/80">SHOP</p>
            <p className="mt-2 text-[15px] text-paper/85">{ADDRESS}</p>
          </div>
        </div>
        <div className="border-t border-paper/10">
          <p className="mx-auto max-w-7xl px-6 py-5 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/55 md:px-10">
            © BIRKENFELD HVAC BAKERSFIELD · 24 HR DISPATCH · ROLL COLD
          </p>
        </div>
      </footer>
    </main>
  );
}
