import { useEffect, useRef, useState, type ReactNode } from "react";
import { CONTACT } from "../data";
import {
  DEFAULT_WA_MESSAGE,
  WA_NUMBER,
  waApiHref,
  waHref,
} from "../utils/whatsapp";

/* ------------------------------------------------------------------ */
/* The mark: an original WD badge drawn in the user's chrome + neon idiom.
   Drop their own logo file over this by swapping the <img> in Header.  */
/* ------------------------------------------------------------------ */
/* Round seal version of the logo — the top-right badge on the hero. */
export function LogoSeal({
  size = 200,
  flicker = false,
  className = "",
}: {
  size?: number;
  flicker?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      role="img"
      aria-label="WD — Website Design and Institution Advertising"
      className={`${flicker ? "flicker" : ""} ${className}`}
    >
      <defs>
        <linearGradient id="seal-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#cfd8e3" />
          <stop offset="58%" stopColor="#8b95a5" />
          <stop offset="100%" stopColor="#f4f7fb" />
        </linearGradient>
        <linearGradient id="seal-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d8f0ff" />
          <stop offset="45%" stopColor="#3fc8ff" />
          <stop offset="100%" stopColor="#0b4fd8" />
        </linearGradient>
        <radialGradient id="seal-field" cx="50%" cy="38%" r="64%">
          <stop offset="0%" stopColor="#0d1b33" />
          <stop offset="100%" stopColor="#05070c" />
        </radialGradient>
        <path id="seal-arc" d="M24 110 A86 86 0 0 0 196 110" fill="none" />
      </defs>

      {/* field + double ring */}
      <circle cx="110" cy="110" r="106" fill="url(#seal-field)" />
      <circle
        cx="110"
        cy="110"
        r="106"
        fill="none"
        stroke="url(#seal-gold)"
        strokeWidth="3.5"
      />
      <circle
        cx="110"
        cy="110"
        r="99"
        fill="none"
        stroke="url(#seal-chrome)"
        strokeWidth="1.5"
        opacity="0.85"
      />

      {/* globe + orbit behind the monogram */}
      <circle
        cx="110"
        cy="92"
        r="42"
        fill="none"
        stroke="#1e90ff"
        strokeWidth="1.5"
        opacity="0.55"
      />
      <ellipse
        cx="110"
        cy="92"
        rx="18"
        ry="42"
        fill="none"
        stroke="#1e90ff"
        strokeWidth="1.2"
        opacity="0.45"
      />
      <path d="M68 92 H152" stroke="#1e90ff" strokeWidth="1.2" opacity="0.45" />
      <ellipse
        cx="110"
        cy="92"
        rx="56"
        ry="22"
        transform="rotate(-24 110 92)"
        fill="none"
        stroke="url(#seal-gold)"
        strokeWidth="3"
      />

      {/* W — brushed chrome */}
      <path
        d="M40 58 L60 124 L79 86 L98 124 L118 58"
        fill="none"
        stroke="url(#seal-chrome)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* D — electric blue */}
      <path
        d="M124 58 H146 A33 33 0 0 1 146 124 H124"
        fill="none"
        stroke="url(#seal-gold)"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* wordmarks */}
      <text
        x="110"
        y="142"
        textAnchor="middle"
        fontFamily="Archivo, 'Arial Black', sans-serif"
        fontWeight="900"
        fontSize="15"
        letterSpacing="0.5"
        fill="url(#seal-chrome)"
      >
        WEBSITE DESIGN
      </text>
      <text
        x="110"
        y="158"
        textAnchor="middle"
        fontFamily="Archivo, 'Arial Black', sans-serif"
        fontWeight="900"
        fontSize="9"
        letterSpacing="0.4"
        fill="url(#seal-gold)"
      >
        INSTITUTION ADVERTISING
      </text>

      {/* tagline riding the lower arc */}
      <text fontFamily="Yellowtail, cursive" fontSize="14" fill="#e6edf7">
        <textPath href="#seal-arc" startOffset="50%" textAnchor="middle">
          Design · Promote · Grow
        </textPath>
      </text>
    </svg>
  );
}

export function BrandMark({
  size = 44,
  flicker = false,
  className = "",
}: {
  size?: number;
  flicker?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="WD — Website Design and Institution Advertising"
      className={`${flicker ? "flicker" : ""} ${className}`}
    >
      <defs>
        <linearGradient id="wd-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="42%" stopColor="#c9d4e2" />
          <stop offset="56%" stopColor="#7e8ca1" />
          <stop offset="100%" stopColor="#f2f6fc" />
        </linearGradient>
        <radialGradient id="wd-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1e90ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#1e90ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="32" r="31" fill="#05070c" />
      <circle cx="32" cy="32" r="27" fill="url(#wd-glow)" />
      {/* orbit swoosh */}
      <ellipse
        cx="32"
        cy="32"
        rx="27.5"
        ry="12"
        transform="rotate(-26 32 32)"
        fill="none"
        stroke="#1e90ff"
        strokeWidth="2"
        opacity="0.85"
      />
      {/* broken sign-frame ring */}
      <circle
        cx="32"
        cy="32"
        r="30.5"
        fill="none"
        stroke="url(#wd-chrome)"
        strokeWidth="2.4"
        strokeDasharray="44 12 90 12"
        strokeLinecap="round"
      />
      <circle
        cx="32"
        cy="32"
        r="26.5"
        fill="none"
        stroke="#3fc8ff"
        strokeWidth="1"
        opacity="0.5"
      />
      {/* W */}
      <path
        d="M12 21 L18.5 45 L25.5 30 L32.5 45 L39 21"
        fill="none"
        stroke="url(#wd-chrome)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* D */}
      <path
        d="M42 21 H47.5 A12 12 0 0 1 47.5 45 H42"
        fill="none"
        stroke="#3fc8ff"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="12.5" cy="47" r="1.9" fill="#3fc8ff" />
      <circle cx="52" cy="17" r="1.9" fill="#ffffff" />
      <circle cx="55.5" cy="43" r="1.6" fill="#1e90ff" />
    </svg>
  );
}

/* Fixed vertical spec rail — desktop only */
export function Rail() {
  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 z-50 w-14 flex-col items-center justify-between border-r border-white/10 bg-void/80 backdrop-blur-sm py-4">
      <div className="flex flex-col items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-signal pulse-dot" />
        <span className="label text-signal/90 [writing-mode:vertical-rl] rotate-180">
          Open for work
        </span>
      </div>

      <a
        href={`mailto:${CONTACT.email}`}
        className="label text-steel hover:text-brandhi transition-colors [writing-mode:vertical-rl] rotate-180 max-h-[42vh] overflow-hidden text-ellipsis whitespace-nowrap"
      >
        {CONTACT.email}
      </a>

      <a
        href={`tel:${CONTACT.phoneTel}`}
        className="label num text-paper hover:text-brandhi transition-colors [writing-mode:vertical-rl] rotate-180 tracking-[0.3em]"
      >
        {CONTACT.phoneDisplay}
      </a>
    </aside>
  );
}

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#offer", label: "Offer" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 lg:left-14 z-50 transition-colors duration-300 ${
        solid
          ? "bg-void/92 backdrop-blur-md border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <BrandMark size={38} />
          <span className="hidden sm:block leading-none">
            <span className="block font-display text-[15px] font-extrabold tracking-tight text-paper">
              WD <span className="text-steel font-medium">/ Studio</span>
            </span>
            <span className="label block text-[9px] text-brandhi/80 mt-1">
              Design · Promote · Grow
            </span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="label text-steel transition-colors hover:text-paper"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${CONTACT.phoneTel}`}
            className="hidden sm:inline-flex items-center gap-2 border border-brandhi/50 bg-brand/10 px-4 py-2 label num text-paper transition-all hover:bg-brand hover:text-void hover:shadow-[0_0_24px_rgba(30,144,255,0.5)]"
          >
            <PhoneIcon />
            {CONTACT.phoneDisplay}
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex h-10 w-10 items-center justify-center border border-white/15 text-paper"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 block h-[2px] w-5 bg-current transition-all ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 block h-[2px] w-5 bg-current transition-all ${
                  open ? "top-1.5 -rotate-45" : "top-2.5"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* mobile sheet */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-out ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="border-t border-white/10 bg-void/97 px-5 py-4 backdrop-blur-md">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/8 py-3 font-display text-lg font-bold italic text-paper"
            >
              {n.label}
            </a>
          ))}
          <div className="mt-4 flex gap-2">
            <a
              href={`tel:${CONTACT.phoneTel}`}
              className="flex-1 bg-brand px-3 py-3 text-center label num text-void"
            >
              Call {CONTACT.phoneDisplay}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex-1 border border-white/20 px-3 py-3 text-center label text-paper"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export function PhoneIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export function MailIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" />
      <path d="m3 6 9 6.5L21 6" />
    </svg>
  );
}

export function CopyButton({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const [done, setDone] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const el = document.createElement("textarea");
      el.value = value;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setDone(true);
    window.setTimeout(() => setDone(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="label border border-white/15 px-3 py-2 text-steel transition-all hover:border-brandhi hover:text-brandhi"
    >
      {done ? "Copied ✓" : "Copy"}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* WhatsApp: one shared handler that arms a "did it open?" check, so a  */
/* blocked pop-up never leaves the visitor stuck.                       */
/* ------------------------------------------------------------------ */
function useWaArm() {
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (document.visibilityState === "visible" && document.hasFocus()) {
        window.dispatchEvent(
          new CustomEvent("wd:wa-fallback", { detail: DEFAULT_WA_MESSAGE })
        );
      }
    }, 1700);
  };
}

export function WhatsAppGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4 0-.5.1-.7l.4-.5c.1-.2.1-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

export function WhatsAppButton({
  message,
  className = "",
  children,
}: {
  message?: string;
  className?: string;
  children: ReactNode;
}) {
  const arm = useWaArm();
  return (
    <a
      href={waHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={arm}
      className={className}
    >
      {children}
    </a>
  );
}

/** Persistent floating WhatsApp action, bottom-right of every screen. */
export function WhatsAppFab() {
  const arm = useWaArm();
  return (
    <a
      href={waHref(DEFAULT_WA_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={arm}
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-4 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brandhi text-void shadow-[0_0_28px_rgba(63,200,255,0.55)] transition-transform duration-200 hover:scale-105 sm:right-6"
    >
      <WhatsAppGlyph className="h-7 w-7" />
      <span className="label pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap border border-brandhi/50 bg-panel px-3 py-2 text-paper opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}

/** Shown only when the WhatsApp link did not open — offers a way out. */
export function WhatsAppToast() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handler = () => {
      setOpen(true);
      window.setTimeout(() => setOpen(false), 16000);
    };
    window.addEventListener("wd:wa-fallback", handler);
    return () => window.removeEventListener("wd:wa-fallback", handler);
  }, []);

  if (!open) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(WA_NUMBER);
    } catch {
      /* clipboard unavailable — the number is on screen anyway */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="status"
      className="fixed right-4 bottom-24 z-[60] w-[min(21rem,calc(100vw-2rem))] border border-brandhi/60 bg-panel p-4 shadow-[0_0_32px_rgba(30,144,255,0.35)] sm:right-6"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="label flex items-center gap-2 text-brandhi">
          <WhatsAppGlyph className="h-4 w-4" /> WhatsApp didn&rsquo;t open
        </span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Dismiss"
          className="text-steel transition-colors hover:text-paper"
        >
          ✕
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-paper/80">
        No problem — message us on{" "}
        <span className="num font-mono text-paper">{CONTACT.phoneDisplay}</span>{" "}
        or open WhatsApp in your browser.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <a
          href={waApiHref(DEFAULT_WA_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="label bg-brandhi px-3 py-2 text-void transition-colors hover:bg-white"
        >
          Open WhatsApp
        </a>
        <a
          href={`tel:${CONTACT.phoneTel}`}
          className="label num border border-white/25 px-3 py-2 text-paper transition-colors hover:border-brandhi hover:text-brandhi"
        >
          Call {CONTACT.phoneDisplay}
        </a>
        <button
          type="button"
          onClick={copy}
          className="label border border-white/25 px-3 py-2 text-steel transition-colors hover:border-brandhi hover:text-brandhi"
        >
          {copied ? "Copied ✓" : "Copy number"}
        </button>
      </div>
    </div>
  );
}

/* Continuous signage ticker */
export function Ticker() {
  const items = [
    "Design",
    "Promote",
    "Grow",
    CONTACT.phoneDisplay,
    CONTACT.email,
    "Free domain + 1 year hosting",
    "SEO on every build",
    "Institution advertising",
  ];

  const strip = (key: string) => (
    <div key={key} className="flex shrink-0 items-center" aria-hidden="true">
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`label px-6 py-3 whitespace-nowrap ${
              t.includes("@") || t.includes("0739")
                ? "text-brandhi num"
                : "text-paper/85"
            }`}
          >
            {t}
          </span>
          <span className="text-brand/70">◆</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-navy/70">
      <span className="sr-only">
        Design, promote, grow. Call {CONTACT.phoneDisplay} or email{" "}
        {CONTACT.email}. Free domain plus one year hosting.
      </span>
      <div className="ticker-track flex w-max" aria-hidden="true">
        {strip("a")}
        {strip("b")}
        {strip("c")}
        {strip("d")}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-void to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-void to-transparent" />
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-void">
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark size={52} />
              <div className="leading-tight">
                <p className="font-display text-xl font-black italic tracking-tight text-paper">
                  WEBSITE DESIGN
                </p>
                <p className="font-display text-lg font-black italic tracking-tight neon">
                  &amp; INSTITUTION ADVERTISING
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm text-steel">
              Modern websites, institution branding and digital advertising for
              businesses, schools, churches and organisations.
            </p>
            <p className="mt-4 font-script text-2xl text-brandhi">
              Your Success, Our Priority
            </p>
          </div>

          <div>
            <p className="label text-steel/70">Sitemap</p>
            <ul className="mt-4 space-y-2">
              {[
                { href: "#services", label: "Services" },
                { href: "#process", label: "Process" },
                { href: "#offer", label: "Free domain offer" },
                { href: "#contact", label: "Get a quote" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-paper/80 transition-colors hover:text-brandhi"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-steel/70">Talk to us</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-paper transition-colors hover:text-brandhi"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phoneTel}`}
                  className="num font-mono text-lg text-paper transition-colors hover:text-brandhi"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <WhatsAppButton
                  message="Hi WD, I'd like to talk about a website."
                  className="inline-flex items-center gap-2 text-paper transition-colors hover:text-brandhi"
                >
                  <WhatsAppGlyph className="h-4 w-4" /> WhatsApp us →
                </WhatsAppButton>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-steel/60">
            © {new Date().getFullYear()} WD Studio · Design · Promote · Grow
          </p>
          <p className="label text-steel/60 num">
            {CONTACT.phoneDisplay} · {CONTACT.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
