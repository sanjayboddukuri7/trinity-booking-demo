import { useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { BedDouble, ChevronLeft, ChevronRight, Coffee, Flame, Leaf, Minus, Mountain, Plus, Users, Wifi } from "lucide-react";
import { PH, inr, type Photo } from "../models";
import { Parallax, Reveal, SplitWords, reducedMotion, scrollToId } from "../trinity/kit";
import { Confirmed, Eyebrow, Faq, Img, Shell, iso, okPhone, taken, useBookings, type Booking, Voices } from "../site";

type Room = { k: string; t: string; rate: number; max: number; pics: Photo[]; d: string; feats: string[] };
const ROOMS: Room[] = [
  { k: "valley", t: "Valley View Room", rate: 3800, max: 2, pics: [PH.roomView, PH.valley, PH.hills], d: "Private balcony facing the valley. Mist rolls in every morning.", feats: ["Queen bed", "Balcony", "Hot water"] },
  { k: "cottage", t: "Plantation Cottage", rate: 5200, max: 3, pics: [PH.cottage, PH.roomWood, PH.cherries], d: "A stone cottage inside the coffee estate with a sit-out.", feats: ["King bed", "Sit-out", "Bathtub"] },
  { k: "family", t: "Family Suite", rate: 7400, max: 5, pics: [PH.cottage2, PH.roomBright, PH.pool], d: "Two bedrooms, a living room and a view of the pool.", feats: ["2 bedrooms", "Living room", "Pool view"] },
];
const ADDONS = [
  { k: "breakfast", t: "Coorg breakfast", d: "Akki roti, kadambuttu, estate coffee", per: "person/night", price: 300, icon: Coffee },
  { k: "walk", t: "Plantation walk", d: "2-hour guided coffee & pepper trail", per: "person", price: 500, icon: Leaf },
  { k: "bonfire", t: "Bonfire & BBQ night", d: "Once during your stay", per: "stay", price: 1500, icon: Flame },
];
const PLACE = "Misty Hills Homestay, Madikeri, Coorg, Karnataka";
const DAY = 864e5;

export default function Stay() {
  const [room, setRoom] = useState(ROOMS[1].k);
  return (
    <Shell slug="stay" place={PLACE}
      brand={<span className="flex items-center gap-2"><Mountain className="w-6 h-6 text-accent" /><span className="font-display text-2xl font-semibold">Misty Hills</span></span>}
      nav={[["Rooms", "rooms"], ["Book", "book"], ["Experiences", "experiences"], ["Location", "location"]]} cta={["Check dates", "book"]}
      credits={[PH.cottage, PH.cottage2, PH.pool, PH.hills, PH.forest, PH.falls, PH.valley, PH.roomWood, PH.roomBright, PH.roomView, PH.cherries, PH.cherries2]}>
      <Hero />
      <Rooms room={room} setRoom={setRoom} />
      <Book room={room} setRoom={setRoom} />
      <Experiences />
      <Voices eyebrow="Guests say" title="Woke up to the hills." items={[{"text": "The view from the hill room at sunrise is worth the whole trip. The host was so warm.", "name": "Priya & Vivek", "role": "Hill room, 2 nights · sample review"}, {"text": "We saw real availability and booked direct, cheaper than the big apps.", "name": "Rohan S.", "role": "Family cottage · sample review"}, {"text": "Home food, bonfire, and total quiet. Exactly what we needed after a long year.", "name": "Anjali T.", "role": "Weekend stay · sample review"}]} />
      <section id="location" className="py-20 scroll-mt-20"><div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
        <Reveal><Eyebrow>Getting here</Eyebrow><h2 className="mt-3 font-display text-5xl font-semibold">6 km from Madikeri</h2><p className="mt-3 text-muted">260 km from Bengaluru (5.5 hrs), 140 km from Mangaluru airport. Free pickup from Madikeri bus stand.</p></Reveal>
        <Faq items={[{ q: "Check-in and check-out?", a: "Check-in from 1 pm, check-out by 11 am. Early check-in when rooms are free." }, { q: "Is the road okay for cars?", a: "Yes, a tarred road till the gate. The last 300 m is gravel but fine for any car." }, { q: "Cancellation?", a: "Full refund up to 7 days before, 50% up to 3 days before." }]} />
      </div></section>
    </Shell>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const clip = useTransform(scrollYProgress, [0, 0.6], reducedMotion() ? ["inset(0% 0% 0% 0% round 0px)", "inset(0% 0% 0% 0% round 0px)"] : ["inset(6% 5% 0% 5% round 40px)", "inset(0% 0% 0% 0% round 0px)"]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reducedMotion() ? "0%" : "18%"]);
  return (
    <section ref={ref} className="relative">
      <div className="wrap pt-12 sm:pt-16 pb-8 text-center">
        <Eyebrow>Homestay in a coffee estate · Coorg</Eyebrow>
        <h1 className="mt-4 font-display text-[48px] sm:text-[92px] leading-[0.95] font-semibold max-w-4xl mx-auto"><SplitWords text="Wake up above the clouds." accentFrom={3} /></h1>
      </div>
      <motion.div style={{ clipPath: clip }} className="relative h-[70vh] min-h-[420px] overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 -top-[10%] h-[120%]"><Img p={PH.hills} w={1800} eager className="w-full h-full" alt="Misty green hills" /></motion.div>
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="max-w-3xl mx-auto rounded-[24px] bg-card backdrop-blur p-3 sm:p-4 shadow-2xl grid grid-cols-2 sm:grid-cols-[1fr_1fr_1fr_auto] gap-2 items-center">
            {[["Check in", "Pick on calendar"], ["Check out", "Pick on calendar"], ["Guests", "2 adults"]].map(([l, v]) => <button key={l} onClick={() => scrollToId("book")} className="text-left rounded-xl px-3 py-2 hover:bg-soft"><div className="text-xs text-muted">{l}</div><div className="font-semibold text-sm">{v}</div></button>)}
            <button onClick={() => scrollToId("book")} className="btn-accent h-12 px-6 col-span-2 sm:col-span-1">Check availability</button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function Rooms({ room, setRoom }: { room: string; setRoom: (s: string) => void }) {
  return (
    <section id="rooms" className="py-24 scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>Rooms</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl font-semibold">Three ways to stay</h2></Reveal>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {ROOMS.map((r, i) => <RoomCard key={r.k} r={r} i={i} on={room === r.k} pick={() => { setRoom(r.k); scrollToId("book"); }} />)}
        </div>
      </div>
    </section>
  );
}

function RoomCard({ r, i, on, pick }: { r: Room; i: number; on: boolean; pick: () => void }) {
  const [n, setN] = useState(0);
  return (
    <Reveal delay={i * 0.1} kind="up">
      <article className={"rounded-[28px] bg-card border overflow-hidden h-full flex flex-col transition-colors " + (on ? "border-accent" : "border-line")}>
        <div className="relative h-60 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={n} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.4 }} className="absolute inset-0"><Img p={r.pics[n]} w={700} className="w-full h-full" alt={r.t} /></motion.div>
          </AnimatePresence>
          <button onClick={() => setN((n + r.pics.length - 1) % r.pics.length)} aria-label="Previous photo" className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card grid place-items-center"><ChevronLeft className="w-4 h-4" /></button>
          <button onClick={() => setN((n + 1) % r.pics.length)} aria-label="Next photo" className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card grid place-items-center"><ChevronRight className="w-4 h-4" /></button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">{r.pics.map((_, k) => <span key={k} className={"h-1.5 rounded-full bg-white transition-all " + (k === n ? "w-5" : "w-1.5 opacity-60")} />)}</div>
        </div>
        <div className="p-6 flex-1 flex flex-col">
          <div className="font-display text-2xl font-semibold">{r.t}</div>
          <p className="mt-1 text-muted text-sm">{r.d}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">{r.feats.map((f) => <span key={f} className="chip">{f}</span>)}<span className="chip gap-1"><Users className="w-3 h-3" /> Up to {r.max}</span><span className="chip gap-1"><Wifi className="w-3 h-3" /> Wi-Fi</span></div>
          <div className="mt-auto pt-5 flex items-center justify-between">
            <div><span className="font-display text-3xl font-semibold">{inr(r.rate)}</span><span className="text-sm text-muted"> /night</span></div>
            <button onClick={pick} className={on ? "btn-accent h-10 px-4" : "btn-line h-10 px-4"}>{on ? "Selected" : "Choose"}</button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/** Month calendar where you tap check-in, then check-out. */
function Calendar({ inD, outD, onPick, room }: { inD: number | null; outD: number | null; onPick: (t: number) => void; room: string }) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [offset, setOffset] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const month = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const lead = (month.getDay() + 6) % 7;
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
  const full = (d: Date) => taken(room + iso(d) + "night");
  const end = outD ?? (inD && hover && hover > inD ? hover : null);
  return (
    <div>
      <div className="flex items-center justify-between">
        <button type="button" disabled={offset === 0} onClick={() => setOffset(offset - 1)} aria-label="Previous month" className="w-10 h-10 rounded-full border border-line grid place-items-center disabled:opacity-30"><ChevronLeft className="w-4 h-4" /></button>
        <AnimatePresence mode="wait"><motion.div key={offset} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="font-display text-2xl font-semibold">{month.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</motion.div></AnimatePresence>
        <button type="button" disabled={offset >= 5} onClick={() => setOffset(offset + 1)} aria-label="Next month" className="w-10 h-10 rounded-full border border-line grid place-items-center disabled:opacity-30"><ChevronRight className="w-4 h-4" /></button>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs text-muted">{["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <div key={d}>{d}</div>)}</div>
      <div className="mt-1 grid grid-cols-7 gap-1" onMouseLeave={() => setHover(null)}>
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const t = d.getTime();
          const past = t < today.getTime();
          const blocked = !past && full(d);
          const isIn = t === inD, isOut = t === end;
          const between = inD !== null && end !== null && t > inD && t < end;
          return (
            <button type="button" key={i} disabled={past || blocked} onClick={() => onPick(t)} onMouseEnter={() => setHover(t)}
              aria-label={`${d.toDateString()}${blocked ? ", full" : ""}`} aria-pressed={isIn || isOut}
              className={"relative h-11 rounded-xl text-sm font-medium transition-colors " + (isIn || isOut ? "bg-accent text-on-accent" : between ? "bg-soft" : past ? "opacity-25" : blocked ? "text-muted line-through opacity-50" : "hover:bg-soft")}>
              {d.getDate()}
              {(d.getDay() === 5 || d.getDay() === 6) && !past && !blocked && !(isIn || isOut) && <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent" />}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-muted">Struck-out dates are full for this room. Dots mark weekend nights (+20%).</p>
    </div>
  );
}

function Book({ room, setRoom }: { room: string; setRoom: (s: string) => void }) {
  const r = ROOMS.find((x) => x.k === room)!;
  const [inD, setIn] = useState<number | null>(null);
  const [outD, setOut] = useState<number | null>(null);
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [add, setAdd] = useState<string[]>(["breakfast"]);
  const [f, setF] = useState({ name: "", phone: "" });
  const [err, setErr] = useState("");
  const [done, setDone] = useState<Booking | null>(null);
  const b = useBookings();
  const pick = (t: number) => {
    setErr("");
    if (inD === null || outD !== null || t <= inD) { setIn(t); setOut(null); return; }
    for (let x = inD; x < t; x += DAY) if (taken(room + iso(new Date(x)) + "night")) { setErr("Some nights in between are full. Pick other dates."); setIn(t); setOut(null); return; }
    setOut(t);
  };
  const bill = useMemo(() => {
    if (inD === null || outD === null) return null;
    let room$ = 0, nights = 0;
    for (let x = inD; x < outD; x += DAY) { const d = new Date(x).getDay(); room$ += r.rate * (d === 5 || d === 6 ? 1.2 : 1); nights++; }
    const people = adults + kids;
    const extras = (add.includes("breakfast") ? 300 * people * nights : 0) + (add.includes("walk") ? 500 * people : 0) + (add.includes("bonfire") ? 1500 : 0);
    const gst = (room$ + extras) * 0.12;
    return { nights, room$, extras, gst, total: room$ + extras + gst };
  }, [inD, outD, r.rate, adults, kids, add]);
  const over = adults + kids > r.max;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!bill) return setErr("Please pick check-in and check-out dates.");
    if (over) return setErr(`${r.t} fits up to ${r.max} guests. Choose a bigger room.`);
    if (f.name.trim().length < 2) return setErr("Please enter your name.");
    if (!okPhone(f.phone)) return setErr("Please enter a 10-digit mobile number.");
    setErr("");
    const s = new Date(inD!); s.setHours(13, 0, 0, 0);
    const fmtD = (t: number) => new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
    setDone(b.add({ title: `${r.t} · ${bill.nights} ${bill.nights === 1 ? "night" : "nights"}`, when: `${fmtD(inD!)} – ${fmtD(outD!)}`, detail: `${adults} adults${kids ? `, ${kids} children` : ""} · ${f.name.trim()}${add.length ? " · " + add.map((k) => ADDONS.find((a) => a.k === k)!.t).join(", ") : ""}`, amount: `${inr(bill.total)} (pay 25% to confirm)`, start: s.toISOString(), endMin: 22 * 60 + bill.nights * 1440 - 1440 }, "MH"));
  };
  return (
    <section id="book" className="py-24 bg-card border-y border-line scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>Reserve</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl font-semibold">Choose your dates</h2></Reveal>
        <div className="mt-10">
          {done ? <Confirmed b={done} place={PLACE} onAgain={() => { setDone(null); setIn(null); setOut(null); }} /> : (
            <form onSubmit={submit} noValidate className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
              <div className="min-w-0 space-y-8">
                <div className="flex flex-wrap gap-2">{ROOMS.map((x) => <button type="button" key={x.k} onClick={() => { setRoom(x.k); setIn(null); setOut(null); }} aria-pressed={room === x.k} className={"h-10 px-4 rounded-full border text-sm font-semibold " + (room === x.k ? "bg-accent text-on-accent border-transparent" : "border-line")}><BedDouble className="inline w-4 h-4 mr-1" />{x.t}</button>)}</div>
                <div className="rounded-[24px] border border-line bg-bg p-5"><Calendar inD={inD} outD={outD} onPick={pick} room={room} /></div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <Counter l="Adults" v={adults} set={setAdults} min={1} />
                  <Counter l="Children (5–12)" v={kids} set={setKids} min={0} />
                </div>
                <div className="space-y-2">
                  <div className="font-semibold">Add to your stay</div>
                  {ADDONS.map((a) => {
                    const on = add.includes(a.k);
                    return (
                      <button type="button" key={a.k} onClick={() => setAdd(on ? add.filter((x) => x !== a.k) : [...add, a.k])} aria-pressed={on} className={"w-full flex items-center gap-4 rounded-2xl border p-4 text-left transition-colors " + (on ? "border-accent bg-soft" : "border-line bg-bg")}>
                        <a.icon className="w-6 h-6 text-accent shrink-0" />
                        <span className="flex-1"><b className="block">{a.t}</b><span className="text-sm text-muted">{a.d}</span></span>
                        <span className="text-sm text-right"><b>{inr(a.price)}</b><br /><span className="text-muted">/{a.per}</span></span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="lg:sticky lg:top-28 rounded-[24px] bg-[#1F2A1A] text-[#F5F2E9] p-6">
                <div className="font-display text-2xl font-semibold">{r.t}</div>
                <div className="mt-1 text-sm text-[#F5F2E9]/60">{inD ? new Date(inD).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "Check in"} → {outD ? new Date(outD).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "Check out"}</div>
                <AnimatePresence mode="wait">
                  {bill ? (
                    <motion.div key="bill" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-5 space-y-2 text-sm overflow-hidden">
                      <div className="flex justify-between"><span className="text-[#F5F2E9]/60">{bill.nights} {bill.nights === 1 ? "night" : "nights"}</span><span>{inr(bill.room$)}</span></div>
                      <div className="flex justify-between"><span className="text-[#F5F2E9]/60">Add-ons</span><span>{inr(bill.extras)}</span></div>
                      <div className="flex justify-between"><span className="text-[#F5F2E9]/60">GST (12%)</span><span>{inr(bill.gst)}</span></div>
                      <div className="flex justify-between text-xl font-semibold pt-2 border-t border-white/15"><span>Total</span><span>{inr(bill.total)}</span></div>
                    </motion.div>
                  ) : <motion.p key="none" className="mt-5 text-sm text-[#F5F2E9]/60">Tap a check-in date, then a check-out date.</motion.p>}
                </AnimatePresence>
                <div className="mt-5 space-y-3">
                  <input className="field" placeholder="Your name" aria-label="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
                  <input className="field" placeholder="Mobile number" aria-label="Mobile number" inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
                </div>
                {(err || over) && <p className="mt-3 text-sm text-red-300" role="alert">{err || `${r.t} fits up to ${r.max} guests.`}</p>}
                <button className="btn w-full h-12 mt-5 bg-[#A3C76D] text-[#1F2A1A]">Reserve</button>
                <p className="mt-3 text-xs text-[#F5F2E9]/50">Pay 25% to confirm, the rest at check-out.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Counter({ l, v, set, min }: { l: string; v: number; set: (n: number) => void; min: number }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-line bg-bg p-4">
      <span className="font-semibold">{l}</span>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => set(Math.max(min, v - 1))} aria-label={`Fewer ${l}`} className="w-9 h-9 rounded-full border border-line grid place-items-center"><Minus className="w-4 h-4" /></button>
        <span className="w-5 text-center font-bold">{v}</span>
        <button type="button" onClick={() => set(Math.min(6, v + 1))} aria-label={`More ${l}`} className="w-9 h-9 rounded-full border border-line grid place-items-center"><Plus className="w-4 h-4" /></button>
      </div>
    </div>
  );
}

function Experiences() {
  const items = [
    { t: "Walk through the estate", d: "Coffee, pepper and cardamom grow side by side. Pick ripe cherries in season (Dec–Feb).", p: PH.cherries },
    { t: "Abbey Falls, 20 minutes away", d: "Best right after the monsoon. We pack a picnic if you ask.", p: PH.falls },
    { t: "Sunrise at Raja's Seat", d: "Leave at 5:30 am. Clouds sit below you in the valley.", p: PH.hills },
    { t: "Evenings by the fire", d: "Pandi curry, estate coffee and stories from the family.", p: PH.forest },
  ];
  return (
    <section id="experiences" className="py-24 scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>Experiences</Eyebrow><h2 className="mt-3 font-display text-5xl sm:text-6xl font-semibold">More than a room</h2></Reveal>
        <div className="mt-14 space-y-20">
          {items.map((x, i) => (
            <div key={x.t} className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
              <div className={i % 2 ? "md:order-2" : ""}><Parallax speed={0.14} className="h-72 sm:h-96 rounded-[28px]"><Img p={x.p} w={1000} className="w-full h-full" /></Parallax></div>
              <Reveal kind={i % 2 ? "left" : "right"}>
                <div className="font-display text-7xl text-accent opacity-40 font-semibold">0{i + 1}</div>
                <div className="font-display text-4xl font-semibold">{x.t}</div>
                <p className="mt-3 text-lg text-muted">{x.d}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
