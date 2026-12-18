import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CONTACT, SERVICES } from "../data";
import {
  CopyButton,
  MailIcon,
  PhoneIcon,
  WhatsAppButton,
  WhatsAppGlyph,
  BrandMark,
} from "./Chrome";
import chromeTexture from "../assets/chrome-texture.jpg";

type Errors = Partial<Record<"name" | "phone" | "message", string>>;

export default function Contact({
  service,
  setService,
}: {
  service: string;
  setService: (s: string) => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const composedSubject = `Project enquiry${service ? ` — ${service}` : ""}${
    name ? ` — ${name}` : ""
  }`;
  const composedBody = [
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service || "Not specified"}`,
    "",
    message,
    "",
    "---",
    "Sent from the WD Studio website",
  ].join("\n");

  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    composedSubject
  )}&body=${encodeURIComponent(composedBody)}`;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Please tell us your name";
    if (phone.trim().replace(/\D/g, "").length < 9)
      next.phone = "Enter a phone number we can reach you on";
    if (message.trim().length < 10)
      next.message = "A sentence or two about the project, please";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSent(true);
    window.location.href = mailtoHref;
  };

  const field =
    "w-full border border-white/15 bg-void/70 px-4 py-3.5 text-paper placeholder:text-steel/50 transition-colors focus:border-brandhi focus:outline-none";

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10 bg-void">
      <div className="absolute inset-0">
        <img
          src={chromeTexture}
          alt=""
          aria-hidden
          className="h-full w-full object-cover opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-void/92 to-void" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-brandhi">04 — Get in touch</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-black italic uppercase leading-[0.88] tracking-tight text-paper sm:text-6xl">
              Tell us what you need
              <span className="block neon">we reply within 24h</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-steel">
            Fill the form and your email app opens with everything written for
            you — or just call. We answer Mon&ndash;Sat, 8am&ndash;7pm EAT.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* ------------------------- form ------------------------- */}
          <div className="border border-white/12 bg-navy/70 p-6 backdrop-blur-sm sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                  className="py-6"
                >
                  <BrandMark size={64} flicker />
                  <h3 className="mt-5 font-display text-3xl font-black italic text-paper">
                    Your draft is ready
                  </h3>
                  <p className="mt-3 max-w-md leading-relaxed text-paper/75">
                    Your email app should have opened with the message
                    addressed to{" "}
                    <a
                      href={mailtoHref}
                      className="text-brandhi underline underline-offset-4"
                    >
                      {CONTACT.email}
                    </a>
                    . If nothing opened, use the button below or call us
                    directly.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 bg-brand px-5 py-3.5 label text-void transition-colors hover:bg-brandhi"
                    >
                      <MailIcon /> Open the email again
                    </a>
                    <a
                      href={`tel:${CONTACT.phoneTel}`}
                      className="num inline-flex items-center gap-2 border border-white/25 px-5 py-3.5 label text-paper transition-colors hover:border-brandhi hover:text-brandhi"
                    >
                      <PhoneIcon /> {CONTACT.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="label px-3 py-3.5 text-steel transition-colors hover:text-paper"
                    >
                      Edit the message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="label block text-steel">
                        Your name *
                      </label>
                      <input
                        id="c-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Wanjiru"
                        className={`mt-2 ${field}`}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-signal">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-phone" className="label block text-steel">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="c-phone"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="07XX XXX XXX"
                        className={`mt-2 num ${field}`}
                        aria-invalid={!!errors.phone}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-signal">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="c-service" className="label block text-steel">
                      Service needed
                    </label>
                    <div className="relative mt-2">
                      <select
                        id="c-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className={`${field} appearance-none pr-12`}
                      >
                        <option value="">Not sure yet — advise me</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.num} · {s.title}
                          </option>
                        ))}
                      </select>
                      <span
                        aria-hidden
                        className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-brandhi"
                      >
                        ▾
                      </span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="c-msg" className="label block text-steel">
                      About your project *
                    </label>
                    <textarea
                      id="c-msg"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="We run a school in Nakuru and need a site with an admissions form…"
                      className={`mt-2 resize-y ${field}`}
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-signal">{errors.message}</p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-3 bg-brand px-7 py-4 font-display text-sm font-bold uppercase tracking-widest text-void transition-all hover:bg-brandhi hover:shadow-[0_0_36px_rgba(63,200,255,0.5)]"
                    >
                      Send enquiry
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </button>
                    <p className="label max-w-[16rem] text-steel/80">
                      Opens your email app, addressed to {CONTACT.email}
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* ---------------------- direct contact ---------------------- */}
          <div className="space-y-4">
            <div className="group border border-white/12 bg-panel/70 p-6 transition-all hover:border-brandhi/70 hover:bg-panel">
              <div className="flex items-center justify-between gap-4">
                <span className="label flex items-center gap-2 text-brandhi">
                  <MailIcon /> Email
                </span>
                <CopyButton value={CONTACT.email} label="email address" />
              </div>
              <a
                href={`mailto:${CONTACT.email}`}
                className="mt-3 block break-all font-display text-xl font-bold text-paper transition-colors group-hover:text-brandhi sm:text-2xl"
              >
                {CONTACT.email}
              </a>
            </div>

            <div className="group border border-white/12 bg-panel/70 p-6 transition-all hover:border-brandhi/70 hover:bg-panel">
              <div className="flex items-center justify-between gap-4">
                <span className="label flex items-center gap-2 text-brandhi">
                  <PhoneIcon /> Call / WhatsApp
                </span>
                <CopyButton value={CONTACT.phoneDisplay} label="phone number" />
              </div>
              <a
                href={`tel:${CONTACT.phoneTel}`}
                className="num mt-3 block font-mono text-3xl font-medium tracking-[0.06em] text-paper transition-colors group-hover:text-brandhi sm:text-4xl"
              >
                {CONTACT.phoneDisplay}
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <WhatsAppButton
                message="Hi WD, I'd like to talk about a website."
                className="flex items-center justify-between gap-3 border border-brandhi/50 bg-brand/10 px-6 py-4 label text-paper transition-all hover:bg-brand hover:text-void"
              >
                <span className="flex items-center gap-2">
                  <WhatsAppGlyph className="h-4 w-4" /> Chat on WhatsApp
                </span>
                <span aria-hidden>→</span>
              </WhatsAppButton>
              <div className="border border-white/12 bg-panel/70 px-6 py-4">
                <p className="label text-steel/70">Working hours</p>
                <p className="mt-1.5 text-sm text-paper">Mon&ndash;Sat · 8am&ndash;7pm EAT</p>
              </div>
            </div>

            <div className="border border-white/12 bg-gradient-to-br from-brand/18 to-transparent p-6">
              <p className="font-script text-3xl leading-tight text-brandhi">
                Let&rsquo;s Build Your Online Presence!
              </p>
              <p className="mt-3 text-sm text-paper/75">
                Send sketches, a competitor&rsquo;s link or just a voice note on
                WhatsApp — we will turn it into a quote.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
