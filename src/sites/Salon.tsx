import { useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Check, Clock, Crown, Scissors, Sparkles, Star } from "lucide-react";
import { PH, inr } from "../models";
import { Reveal, SplitWords, reducedMotion, scrollToId, useHorizontal } from "../trinity/kit";
import { Confirmed, DateStrip, Eyebrow, Faq, Img, Shell, dayLabel, days, fmt, iso, okPhone, taken, useBookings, type Booking, Voices } from "../site";

const MENU = [
  { cat: "Hair", items: [["Haircut & styling", 45, 699], ["Hair spa", 60, 1499], ["Global colour", 120, 3999], ["Keratin smoothening", 150, 5999], ["Blow-dry", 30, 499]] },
  { cat: "Skin", items: [["Clean-up", 45, 999], ["Hydra facial", 75, 3499], ["De-tan pack", 30, 799]] },
  { cat: "Nails", items: [["Classic manicure", 40, 699], ["Gel polish", 45, 1199], ["Spa pedicure", 50, 999]] },
  { cat: "Bridal", items: [["Bridal makeup trial", 90, 4999], ["Pre-bridal package", 180, 9999]] },
] as const;
const ALL = MENU.flatMap((c) => c.items.map(([n, m, p]) => ({ n, m, p, cat: c.cat })));
const TEAM = [
  { n: "Ishita", r: "Senior stylist · Colour expert", s: 4.9, k: ["Hair"] },
  { n: "Farhan", r: "Creative director · Cuts", s: 4.9, k: ["Hair"] },
  { n: "Meghana", r: "Skin therapist", s: 4.8, k: ["Skin"] },
  { n: "Roshni", r: "Nail artist", s: 4.8, k: ["Nails"] },
  { n: "Kavya", r: "Bridal makeup artist", s: 5.0, k: ["Bridal", "Skin"] },
];
const PLACE = "Velvet Salon & Spa, Road No. 36, Jubilee Hills, Hyderabad";

export default function Salon() {
  const [picked, setPicked] = useState<string[]>(["Haircut & styling"]);
  const [who, setWho] = useState("Any stylist");
  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  return (
    <Shell slug="salon" place={PLACE}
      brand={<span className="flex items-center gap-2"><Crown className="w-5 h-5 text-accent" /><span className="font-display text-2xl font-semibold tracking-wide">VELVET</span></span>}
      nav={[["Services", "services"], ["Stylists", "team"], ["Gallery", "gallery"], ["Book", "book"]]} cta={["Book now", "book"]}
      credits={[PH.stylist, PH.barber, PH.salonRoom, PH.salonChairs, PH.salonDark, PH.nails, PH.nailsDark, PH.facial]}>
      <Hero />
      <Services picked={picked} toggle={toggle} />
      <Team who={who} setWho={setWho} />
      <Gallery />
      <Book picked={picked} who={who} toggle={toggle} />
      <Voices eyebrow="Guests say" title="Booked in a minute, loved for weeks." items={[{"text": "I booked at midnight, picked my stylist, and walked straight in at 11. No waiting at all.", "name": "Meghana R.", "role": "Hair colour · sample review"}, {"text": "Best bridal trial I have had. They saved my look so the wedding day was stress-free.", "name": "Ayesha K.", "role": "Bridal makeup · sample review"}, {"text": "Changing my slot took two taps. Small thing, but it is why I keep coming back.", "name": "Karthik V.", "role": "Haircut & beard · sample review"}]} />
      <section className="py-20"><div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
        <Reveal><Eyebrow>Good to know</Eyebrow><h2 className="mt-3 font-display text-5xl">Before your visit</h2></Reveal>
        <Faq items={[{ q: "Can I change or cancel?", a: "Yes, from My bookings, up to 2 hours before your slot, at no charge." }, { q: "Do I pay now?", a: "No. You pay at the salon after your service, by UPI, card or cash." }, { q: "Which products do you use?", a: "L'Oréal Professionnel and Olaplex for hair, and dermatologist-approved brands for skin." }]} />
      </div></section>
    </Shell>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, reducedMotion() ? 1.05 : 1.3]);
  const o = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  return (
    <section ref={ref} className="relative h-[92vh] min-h-[560px] overflow-hidden">
      <motion.div style={{ scale }} className="absolute inset-0"><Img p={PH.salonDark} w={1800} eager className="w-full h-full" alt="Salon interior" /></motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#100D0C] via-[#100D0C]/60 to-[#100D0C]/30" />
      <motion.div style={{ opacity: o }} className="relative wrap h-full flex flex-col justify-end pb-20">
        <motion.span initial={{ width: 0 }} animate={{ width: 96 }} transition={{ duration: 1.2, delay: 0.3 }} className="block h-px bg-accent mb-6" />
        <span className="text-accent uppercase tracking-[0.3em] text-xs">Jubilee Hills · Since 2012</span>
        <h1 className="mt-4 font-display text-[56px] sm:text-[110px] leading-[0.9] font-semibold max-w-4xl"><SplitWords text="Your hour of calm, beautifully done." accentFrom={3} delay={0.2} /></h1>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => scrollToId("services")} className="btn-accent h-12 px-7">Choose services</button>
          <span className="inline-flex items-center gap-2 h-12 px-5 rounded-full border border-line text-sm"><Star className="w-4 h-4 fill-accent text-accent" /> 4.9 from 3,200 reviews</span>
        </div>
      </motion.div>
    </section>
  );
}

function Services({ picked, toggle }: { picked: string[]; toggle: (n: string) => void }) {
  const [cat, setCat] = useState<string>("Hair");
  const total = ALL.filter((x) => picked.includes(x.n));
  return (
    <section id="services" className="py-24 scroll-mt-20">
      <div className="wrap grid lg:grid-cols-[1.3fr_0.7fr] gap-10 items-start">
        <div>
          <Reveal><Eyebrow>Service menu</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl">Pick one, or a few</h2></Reveal>
          <div className="mt-8 flex gap-6 border-b border-line">
            {MENU.map((c) => (
              <button key={c.cat} onClick={() => setCat(c.cat)} aria-pressed={cat === c.cat} className={"relative pb-3 font-display text-2xl " + (cat === c.cat ? "text-accent" : "text-muted")}>
                {c.cat}{cat === c.cat && <motion.span layoutId="svc-line" className="absolute left-0 right-0 -bottom-px h-0.5 bg-accent" />}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.ul key={cat} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} className="mt-4 divide-y divide-line">
              {MENU.find((c) => c.cat === cat)!.items.map(([n, m, p]) => {
                const on = picked.includes(n);
                return (
                  <li key={n}>
                    <button onClick={() => toggle(n)} aria-pressed={on} className="w-full flex items-center gap-4 py-5 text-left group">
                      <span className={"w-6 h-6 rounded-md border grid place-items-center transition-colors " + (on ? "bg-accent border-accent text-on-accent" : "border-line group-hover:border-accent")}>{on && <Check className="w-4 h-4" />}</span>
                      <span className="flex-1"><span className="block text-lg">{n}</span><span className="text-sm text-muted inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {m} min</span></span>
                      <span className="font-display text-2xl">{inr(p)}</span>
                    </button>
                  </li>
                );
              })}
            </motion.ul>
          </AnimatePresence>
        </div>
        <div className="lg:sticky lg:top-28 rounded-[28px] bg-card border border-line p-6">
          <div className="text-sm text-muted">Your visit</div>
          <div className="mt-2 space-y-1.5 min-h-12">
            <AnimatePresence initial={false}>{total.map((x) => <motion.div key={x.n} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex justify-between text-sm"><span>{x.n}</span><span className="text-muted">{inr(x.p)}</span></motion.div>)}</AnimatePresence>
            {!total.length && <p className="text-sm text-muted">Nothing picked yet.</p>}
          </div>
          <div className="mt-4 pt-4 border-t border-line flex justify-between items-end">
            <span className="text-muted inline-flex items-center gap-1"><Clock className="w-4 h-4" /> {total.reduce((s, x) => s + x.m, 0)} min</span>
            <span className="font-display text-4xl">{inr(total.reduce((s, x) => s + x.p, 0))}</span>
          </div>
          <button disabled={!total.length} onClick={() => scrollToId("book")} className="btn-accent w-full h-12 mt-5">Choose a time</button>
        </div>
      </div>
    </section>
  );
}

function Team({ who, setWho }: { who: string; setWho: (s: string) => void }) {
  return (
    <section id="team" className="py-24 bg-card border-y border-line scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>Stylists</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl">Choose who looks after you</h2></Reveal>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {[{ n: "Any stylist", r: "First available", s: 0, k: [] as string[] }, ...TEAM].map((t, i) => (
            <Reveal key={t.n} delay={i * 0.05} kind="up">
              <button onClick={() => setWho(t.n)} aria-pressed={who === t.n} className={"w-full h-full rounded-[22px] border p-4 text-left transition-all " + (who === t.n ? "border-accent bg-soft -translate-y-1" : "border-line hover:border-accent")}>
                <span className="w-14 h-14 rounded-full grid place-items-center font-display text-2xl" style={{ background: `linear-gradient(135deg, #D4A373, #7A5230)`, color: "#1A120B" }}>{t.n === "Any stylist" ? <Sparkles className="w-6 h-6" /> : t.n[0]}</span>
                <div className="mt-3 font-display text-xl">{t.n}</div>
                <div className="text-xs text-muted">{t.r}</div>
                {t.s > 0 && <div className="mt-1 text-xs text-accent">★ {t.s.toFixed(1)}</div>}
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [ref, x] = useHorizontal();
  const shots = [PH.stylist, PH.nails, PH.salonRoom, PH.facial, PH.barber, PH.nailsDark, PH.salonChairs];
  return (
    <section id="gallery" className="scroll-mt-20">
      <div ref={ref} className="lg:h-[240vh] relative">
        <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center overflow-hidden py-20 lg:py-0">
          <div className="wrap"><Eyebrow>Gallery</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl">Inside Velvet</h2></div>
          <motion.div style={{ x: reducedMotion() ? 0 : x }} className="hidden lg:flex gap-6 mt-10 pl-[max(2rem,calc((100vw-72rem)/2+2rem))]">
            {shots.map((s, i) => <Img key={i} p={s} w={700} className={"shrink-0 rounded-t-full " + (i % 2 ? "w-[320px] h-[440px] mt-12" : "w-[380px] h-[480px]")} />)}
          </motion.div>
          <div className="lg:hidden flex gap-4 mt-8 overflow-x-auto snap-x px-5" data-lenis-prevent>
            {shots.map((s, i) => <Img key={i} p={s} w={500} className="snap-start shrink-0 w-[70vw] h-[380px] rounded-t-full" />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Book({ picked, who, toggle }: { picked: string[]; who: string; toggle: (n: string) => void }) {
  const list = useMemo(() => days(10), []);
  const closed = (d: Date) => d.getDay() === 2;
  const [day, setDay] = useState(() => (closed(list[0]) || new Date().getHours() >= 19 ? (closed(list[1]) ? 2 : 1) : 0));
  const [slot, setSlot] = useState<number | null>(null);
  const [f, setF] = useState({ name: "", phone: "" });
  const [err, setErr] = useState("");
  const [done, setDone] = useState<Booking | null>(null);
  const b = useBookings();
  const sel = ALL.filter((x) => picked.includes(x.n));
  const dur = Math.max(30, sel.reduce((s, x) => s + x.m, 0));
  const now = new Date();
  const slots = useMemo(() => {
    const out: number[] = [];
    for (let m = 10 * 60; m + dur <= 20 * 60 + 30; m += 30) out.push(m);
    return out;
  }, [dur]);
  const busy = (m: number) => taken(who + iso(list[day]) + m) || (day === 0 && m <= now.getHours() * 60 + now.getMinutes() + 30);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!sel.length) return setErr("Please pick at least one service.");
    if (slot === null) return setErr("Please choose a time.");
    if (f.name.trim().length < 2) return setErr("Please enter your name.");
    if (!okPhone(f.phone)) return setErr("Please enter a 10-digit mobile number.");
    setErr("");
    const start = new Date(list[day]); start.setHours(0, slot, 0, 0);
    setDone(b.add({ title: sel.map((x) => x.n).join(" + "), when: `${dayLabel(list[day])}, ${fmt(slot)} – ${fmt(slot + dur)}`, detail: `With ${who} · for ${f.name.trim()}`, amount: inr(sel.reduce((s, x) => s + x.p, 0)) + " (pay at salon)", start: start.toISOString(), endMin: dur }, "VEL"));
  };
  return (
    <section id="book" className="py-24 bg-card border-y border-line scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>Book</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl">Pick your time</h2></Reveal>
        <div className="mt-10">
          {done ? <Confirmed b={done} place={PLACE} onAgain={() => { setDone(null); setSlot(null); }} /> : (
            <form onSubmit={submit} noValidate className="grid lg:grid-cols-[1.3fr_0.7fr] gap-8 items-start">
              <div className="space-y-8 min-w-0">
                <div>
                  <div className="text-sm text-muted mb-2">Services ({dur} min)</div>
                  <div className="flex flex-wrap gap-2">
                    {sel.map((x) => <button type="button" key={x.n} onClick={() => toggle(x.n)} className="chip gap-1.5 py-1.5"><Scissors className="w-3.5 h-3.5 text-accent" />{x.n} ✕</button>)}
                    <button type="button" onClick={() => scrollToId("services")} className="chip py-1.5 text-accent">+ Add service</button>
                  </div>
                </div>
                <div><div className="text-sm text-muted mb-2">Day (closed Tuesdays)</div><DateStrip list={list} value={day} onChange={(i) => { setDay(i); setSlot(null); }} closed={closed} /></div>
                <div>
                  <div className="text-sm text-muted mb-2">Start time with {who}</div>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {slots.map((m) => {
                      const x = busy(m);
                      return <button type="button" key={m} disabled={x} onClick={() => setSlot(m)} aria-pressed={slot === m} className={"h-11 rounded-xl border text-sm font-semibold transition-colors " + (slot === m ? "bg-accent text-on-accent border-transparent" : x ? "border-line opacity-30 line-through" : "border-line hover:border-accent")}>{fmt(m)}</button>;
                    })}
                  </div>
                </div>
              </div>
              <div className="lg:sticky lg:top-28 rounded-[24px] border border-line bg-bg p-6 space-y-3">
                <input className="field" placeholder="Your name" aria-label="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
                <input className="field" placeholder="Mobile number" aria-label="Mobile number" inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
                <div className="text-sm text-muted pt-2">{slot !== null ? `${dayLabel(list[day])}, ${fmt(slot)} – ${fmt(slot + dur)}` : "Choose a time"}</div>
                <div className="font-display text-4xl">{inr(sel.reduce((s, x) => s + x.p, 0))}</div>
                {err && <p className="text-sm text-red-400" role="alert">{err}</p>}
                <button className="btn-accent w-full h-12">Confirm booking</button>
                <p className="text-xs text-muted">Pay at the salon. Free cancellation up to 2 hours before.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
