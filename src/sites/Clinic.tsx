import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Baby, Bone, Brain, Building2, Ear, HeartPulse, Search, Smile, Stethoscope, UserRound, Video } from "lucide-react";
import { PH, inr } from "../models";
import { CountUp, Parallax, Reveal, SplitWords, scrollToId } from "../trinity/kit";
import { Confirmed, DateStrip, Eyebrow, Faq, Img, Shell, dayLabel, days, fmt, iso, okPhone, taken, useBookings, type Booking, Voices } from "../site";

const SPECS = [
  { t: "General physician", i: Stethoscope }, { t: "Cardiology", i: HeartPulse }, { t: "Paediatrics", i: Baby }, { t: "Orthopaedics", i: Bone },
  { t: "Neurology", i: Brain }, { t: "ENT", i: Ear }, { t: "Dental", i: Smile }, { t: "Dermatology", i: UserRound },
];
const DOCS = [
  { n: "Dr. Anjali Rao", s: "General physician", q: "MBBS, MD", y: 14, fee: 500, l: "English, Telugu, Hindi", d: [1, 2, 3, 4, 5, 6], c: "#2563EB" },
  { n: "Dr. Vikram Reddy", s: "Cardiology", q: "MD, DM (Cardiology)", y: 21, fee: 1000, l: "English, Telugu", d: [1, 3, 5], c: "#DC2626" },
  { n: "Dr. Sameera Khan", s: "Paediatrics", q: "MBBS, DCH", y: 11, fee: 700, l: "English, Hindi, Urdu", d: [1, 2, 4, 6], c: "#F59E0B" },
  { n: "Dr. Kiran Kumar", s: "Orthopaedics", q: "MS (Ortho)", y: 17, fee: 800, l: "English, Telugu, Kannada", d: [2, 4, 6], c: "#0D9488" },
  { n: "Dr. Priya Nair", s: "Dermatology", q: "MD (DVL)", y: 9, fee: 700, l: "English, Malayalam, Hindi", d: [1, 2, 3, 5], c: "#DB2777" },
  { n: "Dr. Arjun Mehta", s: "Neurology", q: "DM (Neurology)", y: 15, fee: 1200, l: "English, Hindi", d: [2, 5], c: "#7C3AED" },
  { n: "Dr. Lakshmi Iyer", s: "ENT", q: "MS (ENT)", y: 12, fee: 600, l: "English, Tamil, Telugu", d: [1, 3, 4, 6], c: "#0891B2" },
  { n: "Dr. Rahul Varma", s: "Dental", q: "BDS, MDS", y: 8, fee: 400, l: "English, Telugu", d: [1, 2, 3, 4, 5, 6], c: "#65A30D" },
];
const MORNING = [9 * 60, 9 * 60 + 20, 9 * 60 + 40, 10 * 60, 10 * 60 + 20, 10 * 60 + 40, 11 * 60, 11 * 60 + 20, 11 * 60 + 40, 12 * 60];
const EVENING = [17 * 60, 17 * 60 + 20, 17 * 60 + 40, 18 * 60, 18 * 60 + 20, 18 * 60 + 40, 19 * 60, 19 * 60 + 20];
const PLACE = "CarePlus Multispeciality Hospital, Madhapur, Hyderabad";
const initials = (n: string) => n.replace("Dr. ", "").split(" ").map((x) => x[0]).join("");

export default function Clinic() {
  const [spec, setSpec] = useState("All");
  const [doc, setDoc] = useState(DOCS[0].n);
  const pick = (n: string) => { setDoc(n); scrollToId("book"); };
  return (
    <Shell slug="clinic" place={PLACE}
      brand={<span className="flex items-center gap-2"><span className="w-9 h-9 rounded-xl bg-accent text-on-accent grid place-items-center font-bold text-lg">+</span><span className="font-display text-xl font-bold">CarePlus</span></span>}
      nav={[["Specialities", "specialities"], ["Doctors", "doctors"], ["Book", "book"], ["Visit", "visit"]]} cta={["Book appointment", "book"]}
      credits={[PH.doctor, PH.doctorSteth, PH.consult, PH.telecall, PH.reception, PH.lobby, PH.steth, PH.stethDesk]}>
      <Hero />
      <Specialities spec={spec} setSpec={setSpec} />
      <Doctors spec={spec} pick={pick} />
      <Book doc={doc} setDoc={setDoc} />
      <Voices eyebrow="Patients say" title="Seen on time. Every time." items={[{"text": "I booked the paediatrician online and we were in within ten minutes of our slot.", "name": "Lakshmi N.", "role": "Paediatrics · sample review"}, {"text": "Reports came on WhatsApp the same evening, with a note from the doctor.", "name": "Rahul D.", "role": "Health check-up · sample review"}, {"text": "No more standing in the queue at 7 am for a token. This is how clinics should work.", "name": "Fatima Z.", "role": "General medicine · sample review"}]} />
      <Visit />
    </Shell>
  );
}

/** A queue number that moves on, like the screen in the waiting room. */
function useQueue() {
  const [n, setN] = useState(23);
  useEffect(() => { const t = setInterval(() => setN((x) => (x >= 48 ? 23 : x + 1)), 7000); return () => clearInterval(t); }, []);
  return n;
}

function Hero() {
  const q = useQueue();
  const [s, setS] = useState("");
  const hits = s.length > 1 ? DOCS.filter((d) => (d.n + d.s).toLowerCase().includes(s.toLowerCase())).slice(0, 4) : [];
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)] opacity-60" aria-hidden />
      <div className="wrap relative grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center pt-12 sm:pt-20 pb-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-card border border-line px-3 py-1.5 text-sm"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> OPD open today · 24×7 emergency</span>
          <h1 className="mt-6 font-display text-[44px] sm:text-[72px] leading-[1] font-bold tracking-tight"><SplitWords text="See the right doctor, without the wait." accentFrom={4} /></h1>
          <p className="mt-5 text-lg text-muted max-w-lg">Book in-clinic or video consultations with 60+ specialists. Get a token number and know exactly when to come in.</p>
          <div className="relative mt-8 max-w-lg">
            <div className="flex items-center gap-2 rounded-2xl bg-card border border-line p-2 pl-4 shadow-lg">
              <Search className="w-5 h-5 text-muted" />
              <input value={s} onChange={(e) => setS(e.target.value)} placeholder="Search a doctor or speciality" aria-label="Search a doctor or speciality" className="flex-1 min-w-0 h-11 bg-transparent outline-none" />
              <button onClick={() => scrollToId("doctors")} className="btn-accent h-11 px-5 rounded-xl">Find</button>
            </div>
            <AnimatePresence>
              {hits.length > 0 && (
                <motion.ul initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute z-10 left-0 right-0 mt-2 rounded-2xl bg-card border border-line shadow-xl overflow-hidden">
                  {hits.map((d) => <li key={d.n}><button onClick={() => { setS(""); scrollToId("doctors"); }} className="w-full text-left px-4 py-3 hover:bg-soft"><b>{d.n}</b> <span className="text-sm text-muted">· {d.s}</span></button></li>)}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="relative">
          <Parallax speed={0.08} className="h-[420px] sm:h-[500px] rounded-[32px]"><Img p={PH.consult} w={1000} eager className="w-full h-full" alt="Doctor talking with a patient" /></Parallax>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="absolute -left-2 sm:-left-8 bottom-8 rounded-2xl bg-card border border-line p-4 shadow-2xl w-60">
            <div className="text-xs text-muted">Now serving · Dr. Anjali Rao</div>
            <div className="flex items-baseline gap-2">
              <span className="text-sm text-muted">Token</span>
              <AnimatePresence mode="popLayout"><motion.span key={q} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="font-display text-5xl font-bold text-accent tabular-nums">{q}</motion.span></AnimatePresence>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-soft overflow-hidden"><motion.div key={q} className="h-full bg-accent" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 7, ease: "linear" }} /></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Specialities({ spec, setSpec }: { spec: string; setSpec: (s: string) => void }) {
  return (
    <section id="specialities" className="py-20 scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>Specialities</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">What do you need help with?</h2></Reveal>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SPECS.map((s, i) => (
            <Reveal key={s.t} delay={(i % 4) * 0.06} kind="scale">
              <button onClick={() => { setSpec(spec === s.t ? "All" : s.t); scrollToId("doctors"); }} aria-pressed={spec === s.t}
                className={"group w-full rounded-[22px] border p-5 text-left transition-all hover:-translate-y-1 hover:shadow-lg " + (spec === s.t ? "bg-accent text-on-accent border-transparent" : "bg-card border-line")}>
                <s.i className={"w-8 h-8 group-hover:scale-110 transition-transform " + (spec === s.t ? "" : "text-accent")} />
                <div className="mt-3 font-semibold">{s.t}</div>
                <div className={"text-xs " + (spec === s.t ? "opacity-80" : "text-muted")}>{DOCS.filter((d) => d.s === s.t).length || 1} doctors</div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function nextDay(dws: number[]) {
  const d = new Date();
  for (let i = 0; i < 8; i++) { const x = new Date(); x.setDate(d.getDate() + i); if (dws.includes(x.getDay())) return i === 0 ? "Today" : i === 1 ? "Tomorrow" : x.toLocaleDateString("en-IN", { weekday: "long" }); }
  return "Next week";
}

function Doctors({ spec, pick }: { spec: string; pick: (n: string) => void }) {
  const shown = DOCS.filter((d) => spec === "All" || d.s === spec);
  return (
    <section id="doctors" className="py-20 bg-card border-y border-line scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>{spec === "All" ? "Our doctors" : spec}</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Choose your doctor</h2></Reveal>
        <motion.div layout className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {shown.map((d) => (
              <motion.article layout key={d.n} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="rounded-[24px] border border-line bg-bg p-5 flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="w-14 h-14 rounded-2xl grid place-items-center text-white font-bold text-lg" style={{ background: d.c }}>{initials(d.n)}</span>
                  <div><div className="font-semibold leading-tight">{d.n}</div><div className="text-sm text-muted">{d.s}</div></div>
                </div>
                <div className="mt-4 text-sm space-y-1 text-muted flex-1">
                  <div>{d.q} · {d.y} yrs</div>
                  <div>Speaks {d.l}</div>
                  <div className="text-fg">Next: <b className="text-green-600">{nextDay(d.d)}</b></div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <b>{inr(d.fee)}</b>
                  <button onClick={() => pick(d.n)} className="btn-accent h-10 px-4">Book</button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Book({ doc, setDoc }: { doc: string; setDoc: (s: string) => void }) {
  const d = DOCS.find((x) => x.n === doc)!;
  const list = useMemo(() => days(10), []);
  const closed = (x: Date) => !d.d.includes(x.getDay());
  const late = new Date().getHours() >= 19;
  const firstOpen = (dws: number[]) => list.findIndex((x, i) => dws.includes(x.getDay()) && !(i === 0 && late));
  const [day, setDay] = useState(() => firstOpen(d.d));
  useEffect(() => { setDay(firstOpen(d.d)); setSlot(null); }, [doc]); // eslint-disable-line react-hooks/exhaustive-deps
  const [mode, setMode] = useState<"clinic" | "video">("clinic");
  const [slot, setSlot] = useState<number | null>(null);
  const [f, setF] = useState({ name: "", phone: "", age: "", who: "Myself" });
  const [err, setErr] = useState("");
  const [done, setDone] = useState<Booking | null>(null);
  const b = useBookings();
  const now = new Date();
  const fee = d.fee - (mode === "video" ? 100 : 0);
  const busy = (m: number) => taken(doc + iso(list[day] || list[0]) + m) || (day === 0 && m <= now.getHours() * 60 + now.getMinutes());
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (slot === null) return setErr("Please choose a time.");
    if (f.name.trim().length < 2) return setErr("Please enter the patient's name.");
    if (!(+f.age > 0 && +f.age < 120)) return setErr("Please enter the patient's age.");
    if (!okPhone(f.phone)) return setErr("Please enter a 10-digit mobile number.");
    setErr("");
    const token = (slot < 13 * 60 ? (slot - 9 * 60) / 20 : (slot - 17 * 60) / 20) + 1;
    const start = new Date(list[day]); start.setHours(0, slot, 0, 0);
    setDone(b.add({ title: `${d.n} · ${mode === "video" ? "Video consult" : "In-clinic"}`, when: `${dayLabel(list[day])}, ${fmt(slot)}`, detail: `Token ${token} · ${f.name.trim()} (${f.age}) · ${f.who}`, amount: inr(fee), start: start.toISOString(), endMin: 20 }, "CP"));
  };
  return (
    <section id="book" className="py-24 scroll-mt-20">
      <div className="wrap">
        <Reveal><Eyebrow>Appointment</Eyebrow><h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Book in four quick steps</h2></Reveal>
        <div className="mt-10">
          {done ? (
            <Confirmed b={done} place={PLACE} onAgain={() => { setDone(null); setSlot(null); }} extra={mode === "video" ? <p className="pt-2 text-sm text-accent">The video link arrives on WhatsApp 10 minutes before.</p> : <p className="pt-2 text-sm text-accent">Please come 15 minutes early with old reports.</p>} />
          ) : (
            <form onSubmit={submit} noValidate className="grid lg:grid-cols-[1.25fr_0.75fr] gap-8 items-start">
              <div className="min-w-0 space-y-6">
                <Step n={1} t="Doctor">
                  <select value={doc} onChange={(e) => setDoc(e.target.value)} className="field" aria-label="Doctor">{DOCS.map((x) => <option key={x.n} value={x.n}>{x.n} · {x.s}</option>)}</select>
                </Step>
                <Step n={2} t="How would you like to see them?">
                  <div className="grid grid-cols-2 gap-3">
                    {([["clinic", "In clinic", Building2, inr(d.fee)], ["video", "Video call", Video, inr(d.fee - 100)]] as const).map(([k, l, I, p]) => (
                      <button type="button" key={k} onClick={() => setMode(k)} aria-pressed={mode === k} className={"rounded-2xl border p-4 text-left transition-colors " + (mode === k ? "border-accent bg-soft" : "border-line bg-card")}>
                        <I className="w-6 h-6 text-accent" /><div className="mt-2 font-semibold">{l}</div><div className="text-sm text-muted">{p}</div>
                      </button>
                    ))}
                  </div>
                </Step>
                <Step n={3} t="Day and time">
                  <DateStrip list={list} value={day} onChange={(i) => { setDay(i); setSlot(null); }} closed={closed} />
                  {[["Morning", MORNING], ["Evening", EVENING]].map(([l, arr]) => (
                    <div key={l as string} className="mt-4">
                      <div className="text-sm text-muted mb-2">{l as string}</div>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        {(arr as number[]).map((m) => { const x = busy(m); return <button type="button" key={m} disabled={x} onClick={() => setSlot(m)} aria-pressed={slot === m} className={"h-10 rounded-xl border text-sm font-semibold " + (slot === m ? "bg-accent text-on-accent border-transparent" : x ? "border-line opacity-35 line-through" : "border-line bg-card hover:border-accent")}>{fmt(m)}</button>; })}
                      </div>
                    </div>
                  ))}
                </Step>
                <Step n={4} t="Patient">
                  <div className="flex gap-2 mb-3">{["Myself", "Family member"].map((w) => <button type="button" key={w} onClick={() => setF({ ...f, who: w })} aria-pressed={f.who === w} className={"h-9 px-4 rounded-full border text-sm font-medium " + (f.who === w ? "bg-accent text-on-accent border-transparent" : "border-line")}>{w}</button>)}</div>
                  <div className="grid sm:grid-cols-[1fr_100px] gap-3">
                    <input className="field" placeholder="Patient's full name" aria-label="Patient's full name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
                    <input className="field" placeholder="Age" aria-label="Age" inputMode="numeric" value={f.age} onChange={(e) => setF({ ...f, age: e.target.value.replace(/\D/g, "").slice(0, 3) })} />
                  </div>
                  <input className="field mt-3" placeholder="Mobile number" aria-label="Mobile number" inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
                </Step>
              </div>
              <div className="lg:sticky lg:top-28 rounded-[24px] bg-[#0E1A33] text-white p-6">
                <div className="flex items-center gap-3"><span className="w-12 h-12 rounded-xl grid place-items-center font-bold" style={{ background: d.c }}>{initials(d.n)}</span><div><div className="font-semibold">{d.n}</div><div className="text-sm text-white/60">{d.s}</div></div></div>
                <div className="mt-5 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-white/60">Type</span><b>{mode === "video" ? "Video call" : "In clinic"}</b></div>
                  <div className="flex justify-between"><span className="text-white/60">When</span><b>{slot !== null && list[day] ? `${dayLabel(list[day])}, ${fmt(slot)}` : "—"}</b></div>
                  <div className="flex justify-between"><span className="text-white/60">Fee</span><b>{inr(fee)}</b></div>
                </div>
                {err && <p className="mt-4 text-sm text-red-300" role="alert">{err}</p>}
                <button className="btn w-full h-12 mt-6 bg-white text-[#0E1A33]">Confirm appointment</button>
                <p className="mt-3 text-xs text-white/50">Pay at the hospital or by UPI after the call.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Step({ n, t, children }: { n: number; t: string; children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: n * 0.05 }} className="relative pl-12">
      <span className="absolute left-0 top-0 w-8 h-8 rounded-full bg-accent text-on-accent grid place-items-center text-sm font-bold">{n}</span>
      <div className="font-semibold mb-3 pt-1">{t}</div>
      {children}
    </motion.div>
  );
}

function Visit() {
  return (
    <section id="visit" className="py-20 bg-card border-t border-line scroll-mt-20">
      <div className="wrap">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[[60, "specialists", "+"], [150, "beds", ""], [24, "hour emergency", "×7"], [4.8, "Google rating", ""]].map(([n, l, s]) => (
            <Reveal key={l as string}><div className="font-display text-5xl font-bold text-accent"><CountUp to={n as number} decimals={n === 4.8 ? 1 : 0} suffix={s as string} /></div><div className="text-sm text-muted">{l as string}</div></Reveal>
          ))}
        </div>
        <div className="mt-16 grid lg:grid-cols-2 gap-10">
          <Reveal kind="left"><Img p={PH.reception} w={1000} className="w-full h-72 rounded-[28px]" alt="Hospital reception" /><p className="mt-4 text-muted">Plot 12, Hitech City Road, Madhapur, Hyderabad · OPD 9 am – 8 pm, Mon–Sat · Emergency 24×7</p></Reveal>
          <Faq items={[{ q: "Do I need to pay online?", a: "No. Pay at the reception or by UPI after a video consult." }, { q: "What is a token number?", a: "Your place in the queue. The screen on the website and in the waiting area shows the token being seen now." }, { q: "Do you accept insurance?", a: "Yes, cashless with most insurers and TPAs. Bring your card and ID." }]} />
        </div>
      </div>
    </section>
  );
}
