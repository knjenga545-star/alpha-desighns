import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONTACT, PROCESS, SERVICES, STATS, type Service } from "../data";
import {
  LogoSeal,
  PhoneIcon,
  MailIcon,
  WhatsAppButton,
} from "./Chrome";
import shopfront from "../assets/shopfront.jpg";
import deskDesigner from "../assets/desk-designer.jpg";
import devicesImg from "../assets/devices.jpg";

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

/* ============================== HERO ============================== */
export function Hero() {
  const lines: { text: string; cls: string; amp?: boolean }[] = [
    { text: "WEBSITE", cls: "chrome" },
    { text: "DESIGN", cls: "chrome", amp: true },
    { text: "INSTITUTION", cls: "neon" },
    { text: "ADVERTISING", cls: "chrome" },
  ];

  return (
    <section id="top" className="relative overflow-hidden grain">
      {/* the shopfront photograph */}
      <div className="absolute inset-0">
        <img
          src={shopfront}
          alt="Hardware shopfront on a Kenyan high street"
          className="h-full w-full object-cover object-center opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/85 to-void/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/25 to-void/65" />
      </div>

      {/* round logo, pinned to the top right on desktop */}
      <div className="pointer-events-none absolute top-24 right-5 z-10 hidden lg:block xl:right-12">
        <div className="rounded-full border-2 border-brand/70 bg-void/45 p-2 shadow-[0_0_60px_rgba(30,144,255,0.32)] backdrop-blur-sm">
          <LogoSeal size={214} flicker />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 pt-28 pb-10 sm:px-8 sm:pt-36 lg:pt-44">
        <div className="grid gap-12 lg:grid-cols-[1.55fr_0.85fr] lg:gap-8">
          {/* ---- headline ---- */}
          <div className="typecol">
            {/* round logo, top right of the hero on small screens */}
            <div className="mb-7 flex justify-end lg:hidden">
              <div className="rounded-full border-2 border-brand/70 bg-void/50 p-1.5 shadow-[0_0_44px_rgba(30,144,255,0.3)] backdrop-blur-sm">
                <LogoSeal size={126} flicker />
              </div>
            </div>

            <motion.div
              initial="hidden"
              animate="show"
              custom={0}
              variants={rise}
              className="flex items-center gap-4"
            >
              <span className="h-px w-10 bg-brandhi" />
              <span className="label text-brandhi">Design · Promote · Grow</span>
            </motion.div>

            <h1 className="headline mt-6 font-display font-black italic uppercase leading-[0.82] tracking-[-0.03em]">
              {lines.map((l, i) => (
                <motion.span
                  key={l.text}
                  initial="hidden"
                  animate="show"
                  custom={i + 1}
                  variants={rise}
                  className={`block ${l.cls}`}
                >
                  {l.text}
                  {l.amp && (
                    <span className="ml-3 align-super text-brand" style={{ fontSize: "0.42em" }}>
                      &amp;
                    </span>
                  )}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial="hidden"
              animate="show"
              custom={5}
              variants={rise}
              className="mt-7 max-w-xl text-lg leading-relaxed text-paper/75 sm:text-xl"
            >
              We build modern websites for businesses, schools and
              organisations — then advertise them so the right people find you.
              Hosting, domain and SEO included from day one.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              custom={6}
              variants={rise}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 bg-brand px-7 py-4 font-display text-sm font-bold uppercase tracking-widest text-void transition-all hover:bg-brandhi hover:shadow-[0_0_36px_rgba(63,200,255,0.55)]"
              >
                Start a project
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href={`tel:${CONTACT.phoneTel}`}
                className="num inline-flex items-center gap-3 border border-white/25 px-7 py-4 font-mono text-sm tracking-widest text-paper transition-all hover:border-brandhi hover:text-brandhi"
              >
                <PhoneIcon className="h-4 w-4" />
                {CONTACT.phoneDisplay}
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="hidden sm:inline-flex items-center gap-2 px-2 py-4 text-sm text-steel underline decoration-white/25 underline-offset-4 transition-colors hover:text-brandhi"
              >
                <MailIcon className="h-4 w-4" />
                {CONTACT.email}
              </a>
            </motion.div>
          </div>

          {/* ---- lit sign panel ---- */}
          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="self-end border border-brandhi/30 bg-navy/70 p-6 backdrop-blur-sm glow-box"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <span className="label text-brandhi">Launch offer</span>
              <span className="label flex items-center gap-2 text-signal">
                <span className="h-1.5 w-1.5 rounded-full bg-signal pulse-dot" />
                Available
              </span>
            </div>

            <p className="mt-4 font-display text-2xl font-black italic leading-none text-paper">
              Free domain
              <span className="block neon">+ 1 year hosting</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-steel">
              Included with every full website package. SSL, email and daily
              backups too — no hidden start-up cost.
            </p>

            <dl className="mt-5 space-y-2 border-t border-white/10 pt-4">
              {[
                ["Based in", "Kenya · serving nationwide"],
                ["Replies within", "24 hours"],
                ["Languages", "English · Kiswahili"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-3">
                  <dt className="label text-steel/70">{k}</dt>
                  <dd className="text-right text-sm text-paper">{v}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>

        {/* ---- stats strip ---- */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-14 grid grid-cols-2 gap-px border-t border-white/10 bg-white/10 sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-void px-4 py-5">
              <dt className="font-display text-3xl font-black italic text-brandhi sm:text-4xl">
                {s.value}
              </dt>
              <dd className="label mt-2 text-steel">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

/* ============================ SERVICES ============================ */
export function Services({ onPick }: { onPick: (service: string) => void }) {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const current: Service = SERVICES[active];

  /* Switch tabs, then bring the panel into view if it sits off-screen
     (it is stacked below the list on phones, beside it on desktop). */
  const select = (i: number) => {
    setActive(i);
    requestAnimationFrame(() => {
      const el = panelRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight - 150 || r.bottom < 90) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = SERVICES.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight")
      next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    const target = next;
    select(target);
    requestAnimationFrame(() =>
      document.getElementById(`tab-${SERVICES[target].id}`)?.focus()
    );
  };

  return (
    <section id="services" className="relative border-t border-white/10 bg-void">
      <div className="mx-auto max-w-[1400px] px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-brandhi">01 — Our services</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-black italic uppercase leading-[0.9] tracking-tight text-paper sm:text-6xl">
              Eight ways we get you <span className="neon">found</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-steel">
            Pick a service to see exactly what is included. Every one can be
            booked on its own or bundled into a package.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* ---------------------- tab list ---------------------- */}
          <div
            role="tablist"
            aria-label="Services"
            aria-orientation="vertical"
            onKeyDown={onKey}
            className="border-t border-white/10"
          >
            {SERVICES.map((s: Service, i: number) => {
              const on = i === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={on}
                  aria-controls="service-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  className={`group grid w-full grid-cols-[2.5rem_1fr_1.5rem] items-center gap-3 border-b border-white/10 px-3 py-4 text-left transition-colors duration-200 sm:grid-cols-[3.5rem_1fr_2rem] sm:px-4 sm:py-5 ${
                    on
                      ? "bg-gradient-to-r from-brand/30 via-brand/8 to-transparent"
                      : "hover:bg-gradient-to-r hover:from-brand/15 hover:to-transparent"
                  }`}
                >
                  <span
                    className={`label num ${
                      on ? "text-brandhi" : "text-steel/70 group-hover:text-brandhi"
                    }`}
                  >
                    {s.num}
                  </span>
                  <span
                    className={`font-display text-lg font-black italic uppercase tracking-tight transition-colors sm:text-2xl ${
                      on ? "text-white" : "text-paper/85 group-hover:text-white"
                    }`}
                  >
                    {s.title}
                  </span>
                  <span
                    aria-hidden
                    className={`justify-self-end text-lg transition-all duration-200 ${
                      on
                        ? "translate-x-0 text-brandhi"
                        : "-translate-x-1 text-steel/50 group-hover:translate-x-0 group-hover:text-brandhi"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
            <p className="label mt-4 px-3 text-steel/60">
              ↑ ↓ to switch services
            </p>
          </div>

          {/* ---------------------- tab panel ---------------------- */}
          <div
            ref={panelRef}
            id="service-panel"
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            tabIndex={0}
            style={{ scrollMarginTop: "6rem" }}
            className="glow-box relative overflow-hidden border border-white/12 bg-navy/70 p-6 sm:p-8 lg:sticky lg:top-28 lg:self-start"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -top-8 -right-3 font-display text-[8rem] font-black italic leading-none text-white/[0.045]"
            >
              {current.num}
            </span>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <p className="label text-brandhi">
                  Service {current.num} / 08
                </p>
                <h3 className="mt-3 font-display text-3xl font-black italic uppercase leading-[0.95] tracking-tight text-paper sm:text-4xl">
                  {current.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-paper/75 sm:text-lg">
                  {current.blurb}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {current.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm">
                      <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-brand" />
                      <span className="text-paper/85">{p}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onPick(current.title)}
                    className="group inline-flex items-center gap-2 bg-brand px-5 py-3.5 label text-void transition-all hover:bg-brandhi hover:shadow-[0_0_24px_rgba(63,200,255,0.45)]"
                  >
                    Request this service
                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                  <WhatsAppButton
                    message={`Hi WD, I'm interested in ${current.title}.`}
                    className="inline-flex items-center gap-2 border border-white/25 px-5 py-3.5 label text-paper transition-all hover:border-brandhi hover:text-brandhi"
                  >
                    Ask on WhatsApp
                  </WhatsAppButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ PROCESS ============================= */
export function Process() {
  return (
    <section id="process" className="relative bg-void">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* sticky image column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden border border-white/10">
            <img
              src={deskDesigner}
              alt="A designer working late at a desk lit by a blue monitor"
              className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[520px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="label text-brandhi">Studio · Nairobi</p>
              <p className="mt-2 font-display text-2xl font-black italic text-paper">
                Built by hand, not by template
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-steel">
            Every project gets a named designer and developer — you talk to the
            person actually building your site, not a call centre.
          </p>
        </div>

        {/* steps */}
        <div>
          <p className="label text-brandhi">02 — How we work</p>
          <h2 className="mt-4 font-display text-4xl font-black italic uppercase leading-[0.9] tracking-tight text-paper sm:text-6xl">
            Design. Promote.
            <span className="block neon">Advertise. Grow.</span>
          </h2>

          <ol className="mt-10">
            {PROCESS.map((s, i) => (
              <motion.li
                key={s.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group grid grid-cols-[3rem_1fr] gap-4 border-t border-white/10 py-7 sm:grid-cols-[5rem_1fr] sm:gap-8"
              >
                <span className="label num pt-2 text-steel/70 transition-colors group-hover:text-brandhi">
                  {s.num}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-black italic uppercase tracking-tight text-paper sm:text-3xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-paper/70">
                    {s.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ============================= OFFER ============================= */
export function Offer({ onPick }: { onPick: (service: string) => void }) {
  return (
    <section id="offer" className="relative overflow-hidden border-y border-white/10 bg-navy">
      <div className="absolute inset-0">
        <img
          src={devicesImg}
          alt=""
          aria-hidden
          className="h-full w-full object-cover object-right opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="label text-brandhi">03 — Launch offer</p>
          <h2 className="mt-4 font-display text-5xl font-black italic uppercase leading-[0.85] tracking-tight sm:text-7xl">
            <span className="chrome">Free domain</span>
            <span className="block neon">+ 1 year hosting</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80">
            Order a complete website and the first year of your domain name and
            hosting is on us — SSL certificate, five email addresses and daily
            backups included. Renewals are quoted plainly after year one.
          </p>
          <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
            {[
              ".co.ke / .com / .org",
              "Free SSL, always on",
              "Daily backups",
              "5 email addresses",
            ].map((t) => (
              <li key={t} className="label flex items-center gap-2 text-paper/85">
                <span className="h-1.5 w-1.5 rotate-45 bg-brandhi" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onPick("Free Domain + 1 Year Hosting")}
              className="group inline-flex items-center gap-3 bg-brandhi px-7 py-4 font-display text-sm font-bold uppercase tracking-widest text-void transition-all hover:bg-white hover:shadow-[0_0_36px_rgba(63,200,255,0.5)]"
            >
              Claim the offer
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
            <WhatsAppButton
              message="Hi WD, I'd like to claim the free domain + 1 year hosting offer."
              className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 font-display text-sm font-bold uppercase tracking-widest text-paper transition-all hover:border-brandhi hover:text-brandhi"
            >
              Ask on WhatsApp
            </WhatsAppButton>
          </div>
          <p className="mt-6 font-script text-3xl text-brandhi">
            Let&rsquo;s Build Your Online Presence!
          </p>
        </div>
      </div>
    </section>
  );
}
