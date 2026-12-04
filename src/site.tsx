import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarCheck, CalendarPlus, Check, ChevronDown, Menu, Ticket, Trash2, X } from "lucide-react";
import { creditUrl, MODELS, photoUrl, type Photo } from "./models";
import { PrototypeBar, PrototypeEnding, Reveal, ScrollProgress, scrollToId, useTheme } from "./trinity/kit";
import { QuoteWall } from "./trinity/deep";

/* Shared pieces for the four booking sites: dates, slots, tickets and "my bookings". */

export function Img({ p, w = 900, className = "", alt = "", eager = false }: { p: Photo; w?: number; className?: string; alt?: string; eager?: boolean }) {
  return <img src={photoUrl(p.id, w)} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={"object-cover " + className} />;
}

const KEY = "trinity-booking-demo:";
export function useStored<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(() => {
    try { const raw = localStorage.getItem(KEY + key); return raw ? (JSON.parse(raw) as T) : initial; } catch { return initial; }
  });
  const set = (n: T | ((p: T) => T)) => setV((p) => {
    const val = typeof n === "function" ? (n as (p: T) => T)(p) : n;
    try { localStorage.setItem(KEY + key, JSON.stringify(val)); } catch { /* blocked */ }
    return val;
  });
  return [v, set] as const;
}

export const okPhone = (p: string) => /^[6-9]\d{9}$/.test(p.replace(/\D/g, "").slice(-10));
export const code = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
export const days = (n: number, from = 0) => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i + from); return d; });
export const dayLabel = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
/** Same "booked" answer every visit for a given key, so the page looks real. */
export const taken = (key: string) => { let h = 7; for (const c of key) h = (h * 31 + c.charCodeAt(0)) % 997; return h % 4 === 0; };
/** "10:30" -> minutes */
export const mins = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
export const fmt = (m: number) => { const h = Math.floor(m / 60), mm = m % 60; return `${((h + 11) % 12) + 1}:${String(mm).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`; };

export type Booking = { code: string; title: string; when: string; detail: string; amount?: string; start?: string; endMin?: number; at: number };

type Ctx = { list: Booking[]; add: (b: Omit<Booking, "code" | "at">, prefix: string) => Booking; cancel: (c: string) => void; open: boolean; setOpen: (b: boolean) => void };
const BookCtx = createContext<Ctx | null>(null);
export const useBookings = () => useContext(BookCtx)!;

/** Downloads an .ics file so the visitor can add the booking to their calendar. */
export function addToCalendar(b: Booking, place: string) {
  if (!b.start) return;
  const s = new Date(b.start);
  const e = new Date(s.getTime() + (b.endMin || 60) * 60000);
  const z = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Trinity Tech//Booking Prototype//EN", "BEGIN:VEVENT", `UID:${b.code}@trinity-booking-demo`, `DTSTAMP:${z(new Date())}`, `DTSTART:${z(s)}`, `DTEND:${z(e)}`, `SUMMARY:${b.title}`, `LOCATION:${place}`, `DESCRIPTION:Booking ${b.code} (sample)`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${b.code}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Shell({ slug, children, nav, brand, cta, credits, place }: { slug: string; children: ReactNode; nav: [string, string][]; brand: ReactNode; cta: [string, string]; credits: Photo[]; place: string }) {
  const m = MODELS.find((x) => x.slug === slug)!;
  useTheme(m.theme);
  const i = MODELS.findIndex((x) => x.slug === slug);
  const prev = MODELS[i - 1];
  const next = MODELS[i + 1];
  const [menu, setMenu] = useState(false);
  const [list, setList] = useStored<Booking[]>(slug + ":bookings", []);
  const [open, setOpen] = useState(false);
  const ctx = useMemo<Ctx>(() => ({
    list, open, setOpen,
    add: (b, prefix) => { const nb = { ...b, code: code(prefix), at: Date.now() }; setList((l) => [nb, ...l].slice(0, 8)); return nb; },
    cancel: (c) => setList((l) => l.filter((b) => b.code !== c)),
  }), [list, open, setList]);
  const go = (id: string) => { setMenu(false); scrollToId(id); };
  const uniq = [...new Map(credits.map((c) => [c.by, c])).values()];
  return (
    <BookCtx.Provider value={ctx}>
      <div className="min-h-screen bg-bg text-fg">
        <ScrollProgress />
        <PrototypeBar proto="booking" modelLabel={m.kind} index={i} total={MODELS.length} prevHref={prev && `#/${prev.slug}`} nextHref={next && `#/${next.slug}`} />
        <header className="sticky top-0 z-40 border-b border-line backdrop-blur-md" style={{ background: `color-mix(in srgb, ${m.theme.bg} 86%, transparent)` }}>
          <div className="wrap h-16 flex items-center justify-between gap-3">
            <a href={`#/${slug}`} className="min-w-0">{brand}</a>
            <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
              {nav.map(([l, id]) => <button key={id} onClick={() => go(id)} className="px-3 h-9 rounded-full hover:bg-soft transition-colors">{l}</button>)}
            </nav>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => setOpen(true)} className="relative h-10 px-3 rounded-full border border-line inline-flex items-center gap-1.5 text-sm font-medium hover:bg-soft" aria-label={`My bookings, ${list.length}`}>
                <Ticket className="w-4 h-4" /><span className="hidden sm:inline">My bookings</span>
                {list.length > 0 && <span className="min-w-5 h-5 px-1 rounded-full bg-accent text-on-accent text-[11px] font-bold grid place-items-center">{list.length}</span>}
              </button>
              <button onClick={() => go(cta[1])} className="btn-accent h-10 px-4 hidden sm:inline-flex">{cta[0]}</button>
              <button onClick={() => setMenu(!menu)} className="lg:hidden w-10 h-10 rounded-full border border-line grid place-items-center" aria-label="Menu" aria-expanded={menu}>{menu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}</button>
            </div>
          </div>
          <AnimatePresence>
            {menu && (
              <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden border-t border-line">
                <div className="wrap py-3 grid grid-cols-2 gap-2">
                  {nav.map(([l, id]) => <button key={id} onClick={() => go(id)} className="h-11 rounded-xl border border-line text-sm font-medium">{l}</button>)}
                  <button onClick={() => go(cta[1])} className="col-span-2 h-11 rounded-xl bg-accent text-on-accent text-sm font-semibold">{cta[0]}</button>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>
        <main>{children}</main>
        <div className="bg-bg border-t border-line">
          <p className="wrap py-5 text-xs text-muted">
            Sample {m.kind.toLowerCase()} website. Photos from Unsplash:{" "}
            {uniq.map((c, k) => <span key={c.by}>{k > 0 && ", "}<a href={creditUrl(c.by)} target="_blank" rel="noreferrer" className="underline underline-offset-2">@{c.by}</a></span>)}.
          </p>
        </div>
        <PrototypeEnding proto="booking" current={slug} models={MODELS.map((x) => ({ slug: x.slug, name: x.name, kind: x.kind, image: photoUrl(x.hero.id, 600), color: x.color }))} />
        <MyBookings place={place} />
      </div>
    </BookCtx.Provider>
  );
}

function MyBookings({ place }: { place: string }) {
  const b = useBookings();
  useEffect(() => {
    if (!b.open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && b.setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [b]);
  return (
    <AnimatePresence>
      {b.open && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="My bookings" data-lenis-prevent>
          <motion.div className="absolute inset-0 bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => b.setOpen(false)} />
          <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }} className="absolute right-0 top-0 bottom-0 w-full sm:w-[420px] bg-bg text-fg flex flex-col">
            <div className="h-16 px-6 flex items-center justify-between border-b border-line">
              <div className="font-display text-2xl font-semibold">My bookings</div>
              <button onClick={() => b.setOpen(false)} aria-label="Close" className="w-10 h-10 rounded-full hover:bg-soft grid place-items-center"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-3">
              {b.list.length === 0 && <div className="text-center text-muted py-16"><CalendarCheck className="w-10 h-10 mx-auto opacity-40" /><p className="mt-3">No bookings yet.</p></div>}
              <AnimatePresence initial={false}>
                {b.list.map((x) => (
                  <motion.div key={x.code} layout exit={{ opacity: 0, x: 40, height: 0 }} className="rounded-2xl border border-line bg-card p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div><div className="font-semibold">{x.title}</div><div className="text-sm text-muted">{x.when}</div><div className="text-xs text-muted mt-1">{x.detail}</div></div>
                      <span className="text-xs font-mono rounded-lg bg-soft px-2 py-1">{x.code}</span>
                    </div>
                    <div className="mt-3 flex gap-2">
                      {x.start && <button onClick={() => addToCalendar(x, place)} className="btn-line h-9 px-3 text-xs"><CalendarPlus className="w-3.5 h-3.5" /> Calendar</button>}
                      <button onClick={() => b.cancel(x.code)} className="btn-line h-9 px-3 text-xs"><Trash2 className="w-3.5 h-3.5" /> Cancel</button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <p className="px-6 pb-5 text-xs text-muted">Prototype: bookings are saved only in this browser.</p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/** The confirmation shown after any booking, styled like a ticket. */
export function Confirmed({ b, place, onAgain, extra }: { b: Booking; place: string; onAgain: () => void; extra?: ReactNode }) {
  const { setOpen } = useBookings();
  return (
    <motion.div initial={{ opacity: 0, y: 30, rotateX: -20 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} style={{ transformPerspective: 900 }} className="max-w-xl rounded-[28px] bg-card border border-line overflow-hidden" role="status">
      <div className="p-7 bg-accent text-on-accent">
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.15 }} className="w-14 h-14 rounded-full bg-black/15 grid place-items-center"><Check className="w-7 h-7" /></motion.span>
        <div className="mt-4 font-display text-3xl font-semibold">You're booked!</div>
        <div className="opacity-80">{b.title}</div>
      </div>
      <div className="relative border-t-2 border-dashed border-line">
        <span className="absolute -left-4 -top-4 w-8 h-8 rounded-full bg-bg" aria-hidden /><span className="absolute -right-4 -top-4 w-8 h-8 rounded-full bg-bg" aria-hidden />
      </div>
      <div className="p-7 space-y-2 text-sm">
        <Row k="When" v={b.when} /><Row k="Details" v={b.detail} />{b.amount && <Row k="Amount" v={b.amount} />}<Row k="Booking ID" v={b.code} mono />
        {extra}
        <div className="pt-4 flex flex-wrap gap-2">
          {b.start && <button onClick={() => addToCalendar(b, place)} className="btn-accent h-11"><CalendarPlus className="w-4 h-4" /> Add to calendar</button>}
          <button onClick={() => setOpen(true)} className="btn-line h-11">My bookings</button>
          <button onClick={onAgain} className="btn-line h-11">Book another</button>
        </div>
        <p className="pt-2 text-xs text-muted">Prototype: nothing is sent and no payment is taken.</p>
      </div>
    </motion.div>
  );
}

function Row({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return <div className="flex justify-between gap-4"><span className="text-muted">{k}</span><span className={"text-right font-semibold " + (mono ? "font-mono" : "")}>{v}</span></div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{children}</span>;
}

/** Horizontal strip of upcoming days. */
export function DateStrip({ list, value, onChange, closed }: { list: Date[]; value: number; onChange: (i: number) => void; closed?: (d: Date) => boolean }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1" data-lenis-prevent>
      {list.map((d, i) => {
        const off = closed?.(d);
        return (
          <button type="button" key={i} disabled={off} onClick={() => onChange(i)} aria-pressed={value === i}
            className={"relative shrink-0 w-16 py-2.5 rounded-2xl border text-center transition-colors " + (value === i ? "border-transparent text-on-accent" : off ? "border-line opacity-35" : "border-line hover:bg-soft")}>
            {value === i && <motion.span layoutId="date-pill" className="absolute inset-0 rounded-2xl bg-accent" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
            <span className="relative block text-[11px] opacity-80">{i === 0 && !off ? "Today" : d.toLocaleDateString("en-IN", { weekday: "short" })}</span>
            <span className="relative block text-lg font-bold">{d.getDate()}</span>
            {off && <span className="relative block text-[10px]">Closed</span>}
          </button>
        );
      })}
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <motion.div key={f.q} layout initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
            className={"rounded-2xl border overflow-hidden transition-colors duration-300 " + (on ? "bg-accent text-on-accent border-transparent shadow-[0_24px_50px_-28px_var(--accent)]" : "bg-card border-line hover:border-accent")}>
            <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="w-full flex items-center gap-4 p-5 text-left">
              <span className={"font-display text-2xl tabular-nums w-9 shrink-0 " + (on ? "opacity-70" : "text-accent")}>{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 font-semibold text-lg">{f.q}</span>
              <motion.span animate={{ rotate: on ? 180 : 0 }}><ChevronDown className="w-5 h-5" /></motion.span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-5 pb-5 pl-[4.25rem] opacity-90">
                  {f.a}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

export { Reveal };

/** Client quotes: a heading plus the rotating quote wall. */
export function Voices({ eyebrow = "Kind words", title, items }: { eyebrow?: string; title: string; items: { text: string; name: string; role?: string }[] }) {
  return (
    <section className="py-24">
      <div className="wrap">
        <Reveal className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent">{eyebrow}</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-tight">{title}</h2>
        </Reveal>
        <QuoteWall items={items} />
      </div>
    </section>
  );
}
