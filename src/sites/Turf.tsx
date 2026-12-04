import { useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Car, Droplets, Lightbulb, Minus, Plus, Share2, ShowerHead, Trophy, Users, Zap } from "lucide-react";
import { PH, inr, type Photo } from "../models";
import { Reveal, reducedMotion, scrollToId } from "../trinity/kit";
import { Confirmed, DateStrip, Eyebrow, Faq, Img, Shell, dayLabel, days, fmt, iso, okPhone, taken, useBookings, type Booking, Voices } from "../site";

type Sport = { k: string; t: string; courts: string[]; base: number; peak: number; p: Photo; players: number };
const SPORTS: Sport[] = [
  { k: "football", t: "Football 5-a-side", courts: ["Turf A", "Turf B"], base: 1200, peak: 1800, p: PH.futsal, players: 10 },
  { k: "cricket", t: "Box cricket", courts: ["Box 1", "Box 2"], base: 1000, peak: 1500, p: PH.cricket, players: 12 },
  { k: "badminton", t: "Badminton", courts: ["Court 1", "Court 2", "Court 3", "Court 4"], base: 400, peak: 600, p: PH.badminton, players: 4 },
  { k: "pickleball", t: "Pickleball", courts: ["Court P1", "Court P2"], base: 500, peak: 700, p: PH.net, players: 4 },
];
const HOURS = Array.from({ length: 18 }, (_, i) => 6 + i); // 6 am – 11 pm start
const PLACE = "KickOff Arena, Kondapur, Hyderabad";
const peak = (h: number, d: Date) => h >= 18 || d.getDay() === 0 || d.getDay() === 6;

export default function Turf() {
  const [sport, setSport] = useState(SPORTS[0].k);
  return (
    <Shell slug="turf" place={PLACE}
      brand={<span className="flex items-center gap-2"><Zap className="w-5 h-5 text-accent" /><span className="font-display text-xl font-bold uppercase italic tracking-tight">KickOff<span className="text-accent">Arena</span></span></span>}
      nav={[["Sports", "sports"], ["Book a slot", "grid"], ["Split cost", "split"], ["Leagues", "leagues"]]} cta={["Book a slot", "grid"]}
      credits={[PH.turfGreen, PH.turfLine, PH.futsal, PH.turfNight, PH.badminton, PH.cricket, PH.net]}>
      <Hero />
      <Sports sport={sport} setSport={setSport} />
      <Grid sport={sport} setSport={setSport} />
      <Leagues />
      <Voices eyebrow="Players say" title="Book the slot, just show up and play." items={[{"text": "Our Sunday football group books the 6 am slot every week in under a minute.", "name": "Arjun & team", "role": "5-a-side · sample review"}, {"text": "Split the payment with the team inside the app. No more chasing friends for money.", "name": "Nikhil P.", "role": "Box cricket · sample review"}, {"text": "The floodlights and the surface are great, and booking is even better.", "name": "Sana M.", "role": "Badminton · sample review"}]} />
      <section className="py-20"><div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
        <Reveal><Eyebrow>Rules</Eyebrow><h2 className="mt-3 font-display text-4xl font-bold uppercase">Before you play</h2></Reveal>
        <Faq items={[{ q: "What if it rains?", a: "Our turfs have covered roofs. If play is stopped, we move your slot for free." }, { q: "Can I cancel?", a: "Free cancellation up to 6 hours before. After that, you can move the slot once." }, { q: "Do you rent equipment?", a: "Balls, bats and rackets are free. Shoes on rent for ₹50." }]} />
      </div></section>
    </Shell>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reducedMotion() ? "0%" : "30%"]);
  const skew = useTransform(scrollYProgress, [0, 1], [0, reducedMotion() ? 0 : -6]);
  return (
    <section ref={ref} className="relative h-[90vh] min-h-[560px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0"><Img p={PH.turfNight} w={1800} eager className="w-full h-full" alt="Turf at night under floodlights" /></motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#07120B] via-[#07120B]/70 to-[#07120B]/20" />
      <div className="relative wrap h-full flex flex-col justify-end pb-16">
        <motion.div style={{ skewY: skew }}>
          {["Your game.", "Your slot."].map((w, i) => (
            <motion.div key={w} initial={{ x: i ? 120 : -120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={"font-display font-bold uppercase italic leading-[0.88] tracking-tight text-[60px] sm:text-[128px] " + (i ? "text-accent [text-shadow:0_0_40px_rgba(74,222,128,0.45)]" : "")}>{w}</motion.div>
          ))}
        </motion.div>
        <p className="mt-6 text-lg text-muted max-w-lg">Floodlit turfs and courts open 6 am to midnight. See what's free, book in seconds, split it with your squad.</p>
        <div className="mt-8 flex flex-wrap gap-3 items-center">
          <button onClick={() => scrollToId("grid")} className="btn-accent h-12 px-7 uppercase font-bold">See free slots</button>
          <span className="inline-flex items-center gap-2 text-sm"><span className="w-2 h-2 rounded-full bg-accent animate-ping" /> 6 slots left tonight</span>
        </div>
      </div>
    </section>
  );
}

function Sports({ sport, setSport }: { sport: string; setSport: (s: string) => void }) {
  return (
    <section id="sports" className="py-20 scroll-mt-20">
      <div className="wrap">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {SPORTS.map((s, i) => (
            <Reveal key={s.k} delay={i * 0.07} kind="up">
              <button onClick={() => { setSport(s.k); scrollToId("grid"); }} aria-pressed={sport === s.k} className={"group relative w-full aspect-[3/4] rounded-[24px] overflow-hidden text-left border-2 transition-colors " + (sport === s.k ? "border-accent" : "border-transparent")}>
                <Img p={s.p} w={600} className="absolute inset-0 w-full h-full group-hover:scale-110 transition-transform duration-700" alt="" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                <span className="absolute left-4 right-4 bottom-4">
                  <span className="block font-display text-2xl font-bold uppercase leading-tight">{s.t}</span>
                  <span className="text-sm text-accent font-semibold">from {inr(s.base)}/hr</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 border-y border-line py-4 overflow-hidden">
          <div className="flex w-max gap-12 marquee text-muted">
            {[0, 1].map((k) => <span key={k} className="flex gap-12">{([[Lightbulb, "LED floodlights"], [ShowerHead, "Showers & lockers"], [Droplets, "Free drinking water"], [Car, "Parking for 60 cars"], [Trophy, "Weekly leagues"], [Users, "Find players"]] as const).map(([I, t]) => <span key={t} className="flex items-center gap-2 uppercase tracking-[0.18em] text-sm"><I className="w-4 h-4 text-accent" /> {t}</span>)}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Grid({ sport, setSport }: { sport: string; setSport: (s: string) => void }) {
  const s = SPORTS.find((x) => x.k === sport)!;
  const list = useMemo(() => days(7), []);
  const [day, setDay] = useState(() => (new Date().getHours() >= 21 ? 1 : 0));
  const [sel, setSel] = useState<{ court: string; hours: number[] }>({ court: "", hours: [] });
  const [players, setPlayers] = useState(s.players);
  const [f, setF] = useState({ name: "", phone: "" });
  const [err, setErr] = useState("");
  const [done, setDone] = useState<Booking | null>(null);
  const b = useBookings();
  const d = list[day];
  const nowH = new Date().getHours();
  const busy = (court: string, h: number) => taken(sport + court + iso(d) + h) || (day === 0 && h <= nowH);
  const toggle = (court: string, h: number) => {
    setErr("");
    setSel((p) => {
      if (p.court !== court) return { court, hours: [h] };
      if (p.hours.includes(h)) return { court, hours: p.hours.filter((x) => x !== h) };
      const hs = [...p.hours, h].sort((a, c) => a - c);
      const ok = hs.every((x, i) => i === 0 || x === hs[i - 1] + 1);
      return ok ? { court, hours: hs } : { court, hours: [h] };
    });
  };
  const total = sel.hours.reduce((t, h) => t + (peak(h, d) ? s.peak : s.base), 0);
  const per = Math.ceil(total / Math.max(1, players));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!sel.hours.length) return setErr("Tap one or more free hours in the grid.");
    if (f.name.trim().length < 2) return setErr("Please enter your name.");
    if (!okPhone(f.phone)) return setErr("Please enter a 10-digit mobile number.");
    const h0 = sel.hours[0], h1 = sel.hours[sel.hours.length - 1] + 1;
    const start = new Date(d); start.setHours(h0, 0, 0, 0);
    setDone(b.add({ title: `${s.t} · ${sel.court}`, when: `${dayLabel(d)}, ${fmt(h0 * 60)} – ${fmt(h1 * 60)}`, detail: `${players} players · ${inr(per)} each · ${f.name.trim()}`, amount: inr(total), start: start.toISOString(), endMin: (h1 - h0) * 60 }, "KO"));
    setSel({ court: "", hours: [] });
  };
  const share = `https://wa.me/?text=${encodeURIComponent(`${s.t} at KickOff Arena, ${dayLabel(d)}${sel.hours.length ? `, ${fmt(sel.hours[0] * 60)}` : ""}. ${inr(per)} each. In? (sample)`)}`;
  return (
    <section id="grid" className="py-20 bg-card border-y border-line scroll-mt-20">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal><Eyebrow>Live availability</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-6xl font-bold uppercase italic">Grab a slot</h2></Reveal>
          <div className="flex flex-wrap gap-2">
            {SPORTS.map((x) => <button key={x.k} onClick={() => { setSport(x.k); setSel({ court: "", hours: [] }); setPlayers(x.players); }} aria-pressed={sport === x.k} className={"h-10 px-4 rounded-full text-sm font-semibold border " + (sport === x.k ? "bg-accent text-on-accent border-transparent" : "border-line")}>{x.t}</button>)}
          </div>
        </div>
        {done ? <div className="mt-10"><Confirmed b={done} place={PLACE} onAgain={() => setDone(null)} extra={<a href={share} target="_blank" rel="noreferrer" className="pt-2 inline-flex items-center gap-1.5 text-accent font-semibold text-sm"><Share2 className="w-4 h-4" /> Send to your squad on WhatsApp</a>} /></div> : (
          <>
            <div className="mt-8"><DateStrip list={list} value={day} onChange={(i) => { setDay(i); setSel({ court: "", hours: [] }); }} /></div>
            <div className="mt-6 flex flex-wrap gap-4 text-xs text-muted">
              <span className="flex items-center gap-1.5"><span className="w-4 h-4 rounded bg-soft border border-line" /> Free</span>
              <span className="flex items-center gap-1.5"><span className="w-4 h-4 rounded bg-accent" /> Your pick</span>
              <span className="flex items-center gap-1.5"><span className="w-4 h-4 rounded bg-line opacity-50" /> Booked</span>
              <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-amber-400" /> Peak price</span>
            </div>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-line" data-lenis-prevent>
              <table className="w-full min-w-[720px] text-sm border-collapse">
                <thead><tr><th className="sticky left-0 z-10 bg-card p-3 text-left font-semibold">Time</th>{s.courts.map((c) => <th key={c} className="p-3 font-semibold text-left">{c}</th>)}</tr></thead>
                <tbody>
                  {HOURS.map((h) => (
                    <tr key={h} className="border-t border-line">
                      <td className="sticky left-0 z-10 bg-card p-2 pl-3 whitespace-nowrap text-muted">{fmt(h * 60)} {peak(h, d) && <Zap className="inline w-3 h-3 text-amber-400" />}</td>
                      {s.courts.map((c) => {
                        const x = busy(c, h);
                        const on = sel.court === c && sel.hours.includes(h);
                        return (
                          <td key={c} className="p-1">
                            <motion.button whileTap={{ scale: 0.92 }} disabled={x} onClick={() => toggle(c, h)} aria-pressed={on} aria-label={`${c}, ${fmt(h * 60)}${x ? ", booked" : ""}`}
                              className={"w-full h-9 rounded-lg text-xs font-semibold transition-colors " + (on ? "bg-accent text-on-accent shadow-[0_0_18px_rgba(74,222,128,0.5)]" : x ? "bg-line opacity-50 text-muted line-through cursor-not-allowed" : "bg-soft hover:bg-line")}>
                              {x ? "Booked" : inr(peak(h, d) ? s.peak : s.base)}
                            </motion.button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <form id="split" onSubmit={submit} noValidate className="mt-8 grid lg:grid-cols-[1fr_1fr] gap-6 items-start scroll-mt-24">
              <div className="rounded-[24px] border border-line bg-bg p-6">
                <div className="font-display text-2xl font-bold uppercase">Split the cost</div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-muted">Players</span>
                  <div className="flex items-center gap-3">
                    <button type="button" onClick={() => setPlayers(Math.max(1, players - 1))} aria-label="Fewer players" className="w-10 h-10 rounded-full border border-line grid place-items-center"><Minus className="w-4 h-4" /></button>
                    <span className="w-8 text-center text-2xl font-bold tabular-nums">{players}</span>
                    <button type="button" onClick={() => setPlayers(Math.min(22, players + 1))} aria-label="More players" className="w-10 h-10 rounded-full border border-line grid place-items-center"><Plus className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="mt-5 flex items-end justify-between">
                  <div><div className="text-sm text-muted">Each pays</div><AnimatePresence mode="popLayout"><motion.div key={per} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-5xl font-bold text-accent">{inr(per)}</motion.div></AnimatePresence></div>
                  <a href={share} target="_blank" rel="noreferrer" className="btn-line h-10 px-4 text-sm"><Share2 className="w-4 h-4" /> Share</a>
                </div>
              </div>
              <div className="rounded-[24px] border border-line bg-bg p-6 space-y-3">
                <div className="text-sm text-muted">{sel.hours.length ? `${sel.court} · ${dayLabel(d)} · ${fmt(sel.hours[0] * 60)} – ${fmt((sel.hours[sel.hours.length - 1] + 1) * 60)}` : "Tap free hours in the grid (in a row on one court)"}</div>
                <div className="font-display text-4xl font-bold">{inr(total)}</div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input className="field" placeholder="Your name" aria-label="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
                  <input className="field" placeholder="Mobile number" aria-label="Mobile number" inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
                </div>
                {err && <p className="text-sm text-red-400" role="alert">{err}</p>}
                <button className="btn-accent w-full h-12 uppercase font-bold">Book {sel.hours.length || ""} {sel.hours.length === 1 ? "hour" : "hours"}</button>
              </div>
            </form>
          </>
        )}
      </div>
    </section>
  );
}

function Leagues() {
  const items = [
    { t: "Corporate 5s League", d: "Every Saturday · 16 teams", p: "₹12,000 / team", img: PH.turfGreen },
    { t: "Sunday Box Cricket Cup", d: "8 overs a side · Knockout", p: "₹6,000 / team", img: PH.cricket },
    { t: "Shuttle Smash Doubles", d: "Open & mixed categories", p: "₹800 / pair", img: PH.badminton },
  ];
  return (
    <section id="leagues" className="py-24 scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>Play more</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-6xl font-bold uppercase italic">Leagues & events</h2></Reveal>
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {items.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.1} kind="up">
              <motion.article whileHover={{ rotate: i === 1 ? 0 : i ? 1.5 : -1.5, y: -6 }} className="rounded-[24px] overflow-hidden border border-line bg-card">
                <Img p={x.img} w={700} className="w-full h-48" />
                <div className="p-6">
                  <div className="font-display text-2xl font-bold uppercase leading-tight">{x.t}</div>
                  <div className="text-muted mt-1">{x.d}</div>
                  <div className="mt-4 flex items-center justify-between"><b className="text-accent">{x.p}</b><a href={`https://wa.me/?text=${encodeURIComponent(`Register my team for ${x.t} (sample)`)}`} target="_blank" rel="noreferrer" className="btn-line h-10 px-4 text-sm">Register</a></div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
