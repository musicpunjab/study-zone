"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { supabase } from "../lib/supabase";
import { defaultContent, mergeContent, phoneDisplay, waNumber, type Content } from "../lib/content";

function DemoForm({ c, wa }: { c: Content; wa: (t?: string) => string }) {
  const [f, setF] = useState({ name: "", phone: "", exam: "", cls: "" });

  const set =
    (k: string) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setF({ ...f, [k]: e.target.value });

  const send = () => {
    if (!f.name.trim() || !f.phone.trim()) {
      alert("Kripya apna naam aur mobile number bharein.");
      return;
    }
    const msg =
      `Namaste, mujhe ${c.demo.days} din ke FREE DEMO ke liye register karna hai.\n\n` +
      `Naam: ${f.name}\n` +
      `Mobile: ${f.phone}\n` +
      `Exam: ${f.exam || c.courses[0]?.title || "-"}\n` +
      `Qualification / Class: ${f.cls || "-"}`;
    window.open(wa(msg), "_blank", "noopener,noreferrer");
  };

  const input =
    "w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-blue-200/60 outline-none transition focus:border-amber-400";

  return (
    <div className="mx-auto max-w-xl rounded-3xl border border-amber-400/40 bg-white/5 p-6 backdrop-blur md:p-8">
      <div className="grid gap-4">
        <input className={input} placeholder="Student ka Naam *" value={f.name} onChange={set("name")} />
        <input
          className={input}
          type="tel"
          inputMode="numeric"
          placeholder="Mobile Number *"
          value={f.phone}
          onChange={set("phone")}
        />
        <select className={input} value={f.exam} onChange={set("exam")}>
          {c.courses.map((x) => (
            <option key={x.title} value={x.title} className="text-black">
              {x.title}
            </option>
          ))}
        </select>
        <input
          className={input}
          placeholder="Qualification (jaise 12th, Graduation)"
          value={f.cls}
          onChange={set("cls")}
        />
      </div>
      <button
        type="button"
        onClick={send}
        className="mt-6 w-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 py-4 text-lg font-extrabold text-[#0a1a3a] shadow-lg shadow-orange-500/30 transition hover:scale-[1.02]"
      >
        🎁 Free Demo Register Karein
      </button>
      <p className="mt-3 text-center text-xs text-blue-200/70">
        Button dabane par details WhatsApp par khulengi, aap bhejne se pehle edit kar sakte hain.
      </p>
    </div>
  );
}

export default function Home() {
  const [c, setC] = useState<Content>(defaultContent);

  useEffect(() => {
    if (!supabase) return;
    supabase
      .from("site_content")
      .select("data")
      .eq("id", 1)
      .maybeSingle()
      .then(({ data }) => {
        if (data?.data) setC(mergeContent(data.data as Partial<Content>));
      });
  }, []);

  const phone = c.phone;
  const shown = phoneDisplay(phone);
  const num = waNumber(phone);
  const wa = (text?: string) =>
    text ? `https://wa.me/${num}?text=${encodeURIComponent(text)}` : `https://wa.me/${num}`;
  const whatsapp = wa(`Namaste, mujhe ${c.name} ke baare mein jaankari chahiye.`);
  const demoLink = wa(`Namaste, mujhe ${c.demo.days} din ke FREE DEMO ke liye register karna hai.`);
  const initials = c.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  const firstWord = c.name.split(" ").slice(0, 2).join(" ");
  const restWords = c.name.split(" ").slice(2).join(" ");

  return (
    <main className="min-h-screen scroll-smooth bg-[#071327] text-white">
      {/* TOP STRIP */}
      {c.demo.enabled && (
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 text-center text-sm font-bold text-[#0a1a3a]">
          🎁 {c.demo.days} DIN KI {c.demo.banner} &nbsp;
          <a href={demoLink} target="_blank" rel="noreferrer" className="underline">
            Abhi Register Karein
          </a>
        </div>
      )}

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#071327]/90 px-5 py-3 backdrop-blur-xl md:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-xl font-black text-[#0a1a3a]">
              {initials}
            </div>
            <div className="leading-tight">
              <p className="text-lg font-extrabold tracking-wide">{firstWord}</p>
              <p className="text-[10px] font-semibold tracking-[3px] text-amber-400">
                {restWords} {restWords ? "·" : ""} {c.place}
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-7 text-sm font-medium text-blue-100/80 md:flex">
            <a href="#courses" className="transition hover:text-amber-400">Courses</a>
            <a href="#why" className="transition hover:text-amber-400">Why Us</a>
            <a href="#batches" className="transition hover:text-amber-400">Batches</a>
            {c.demo.enabled && <a href="#demo" className="transition hover:text-amber-400">Free Demo</a>}
            <a href="#faq" className="transition hover:text-amber-400">FAQ</a>
            <a href="#contact" className="transition hover:text-amber-400">Contact</a>
          </div>

          <a
            href={`tel:+${num}`}
            className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-[#0a1a3a] transition hover:bg-amber-300"
          >
            📞 {shown}
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-[#071327] via-[#0c2250] to-[#071327] px-5 py-20 md:px-16 md:py-28"
      >
        <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-blue-600/25 blur-[110px]" />
        <div className="pointer-events-none absolute -right-10 bottom-0 h-96 w-96 rounded-full bg-amber-500/15 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-6 inline-block rounded-full border border-amber-400/40 bg-amber-400/10 px-5 py-2 text-xs font-bold tracking-[3px] text-amber-300">
              ★ {c.hero.badge} ★
            </p>
            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
              {c.hero.title1}
              <span className="block bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">
                {c.hero.title2}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/80 md:text-lg">{c.hero.subtitle}</p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              {c.demo.enabled && (
                <a
                  href={demoLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-8 py-4 text-center font-extrabold text-[#0a1a3a] shadow-lg shadow-orange-500/30 transition hover:-translate-y-1"
                >
                  🎁 {c.demo.days} Din Free Demo Lein
                </a>
              )}
              <a
                href="#courses"
                className="rounded-full border border-white/30 px-8 py-4 text-center font-bold text-white transition hover:border-amber-400 hover:text-amber-400"
              >
                Courses Dekhein →
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-blue-100/80">
              {c.demo.enabled && <p>✅ {c.demo.days} Din Free Demo</p>}
              <p>✅ {c.courses.length}+ Exams Ki Taiyari</p>
              <p>✅ {c.place[0] + c.place.slice(1).toLowerCase()}, Kota</p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-amber-400/30 to-blue-500/20 blur-2xl" />
            <div className="relative rounded-3xl border border-white/15 bg-white/10 p-8 text-center backdrop-blur">
              {c.demo.enabled ? (
                <>
                  <p className="text-sm font-bold tracking-[3px] text-amber-300">LIMITED SEATS</p>
                  <p className="mt-4 text-7xl font-black text-white">{c.demo.days}</p>
                  <p className="text-2xl font-extrabold text-amber-400">DIN FREE DEMO</p>
                  <p className="mt-4 text-blue-100/80">{c.demo.note}</p>
                </>
              ) : (
                <>
                  <p className="text-sm font-bold tracking-[3px] text-amber-300">ADMISSION OPEN</p>
                  <p className="mt-4 text-3xl font-extrabold">Naye Batch Ke Liye Sampark Karein</p>
                </>
              )}
              <a
                href={`tel:+${num}`}
                className="mt-6 block rounded-full bg-white py-3 font-extrabold text-[#0a1a3a] transition hover:bg-amber-300"
              >
                📞 Call: {shown}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="courses" className="px-6 py-24 md:px-14">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="font-semibold tracking-[4px] text-amber-400">★ HAMARE COURSES ★</p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">Kis Exam Ki Taiyari Karni Hai?</h2>
          <p className="mt-4 text-blue-100/70">Rajasthan ke sabse zyada pooche jaane wale sarkari exams.</p>
        </div>

        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {c.courses.map((x) => (
            <div
              key={x.title}
              className="group rounded-2xl border border-white/10 bg-gradient-to-b from-[#10254f] to-[#0a1a3a] p-7 transition duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-xl hover:shadow-amber-400/10"
            >
              <div className="text-5xl transition group-hover:scale-110">{x.icon}</div>
              <h3 className="mt-5 text-xl font-bold text-amber-300">{x.title}</h3>
              <p className="mt-3 min-h-14 leading-7 text-blue-100/70">{x.desc}</p>
              <a
                href={wa(`Namaste, mujhe ${x.title} ki coaching ke baare mein jaankari chahiye.`)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block font-bold text-amber-400 hover:text-amber-200"
              >
                Jaankari Lein →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section id="why" className="bg-[#0a1a3a] px-6 py-24 md:px-14">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="font-semibold tracking-[4px] text-amber-400">★ WHY US ★</p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">Hamein Kyon Chunein?</h2>
        </div>
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {c.features.map((x) => (
            <div key={x.title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-4xl">{x.icon}</div>
              <div>
                <h3 className="text-lg font-bold text-amber-300">{x.title}</h3>
                <p className="mt-2 leading-7 text-blue-100/70">{x.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BATCHES */}
      {c.batches.length > 0 && (
        <section id="batches" className="px-6 py-24 md:px-14">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="font-semibold tracking-[4px] text-amber-400">★ BATCHES ★</p>
            <h2 className="mt-4 text-4xl font-bold md:text-5xl">Batch Timing & Fees</h2>
            <p className="mt-4 text-blue-100/70">{c.timings}</p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {c.batches.map((b) => (
              <div
                key={b.name}
                className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#10254f] to-[#0a1a3a] p-8 text-center transition hover:-translate-y-2 hover:border-amber-400"
              >
                <h3 className="text-xl font-bold text-amber-300">{b.name}</h3>
                <p className="mt-5 text-2xl font-extrabold">🕒 {b.time}</p>
                <p className="mt-3 text-blue-100/70">{b.fee}</p>
                <a
                  href={wa(`Namaste, mujhe ${b.name} (${b.time}) ke baare mein jaankari chahiye.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 block rounded-full bg-amber-400 py-3 font-bold text-[#0a1a3a] transition hover:bg-amber-300"
                >
                  Seat Pooche →
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TESTIMONIALS (khali ho to nahi dikhega) */}
      {c.testimonials.length > 0 && (
        <section className="bg-[#0a1a3a] px-6 py-24 md:px-14">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="font-semibold tracking-[4px] text-amber-400">★ STUDENTS ★</p>
            <h2 className="mt-4 text-4xl font-bold md:text-5xl">Students Ki Baat</h2>
          </div>
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
            {c.testimonials.map((t) => (
              <div key={t.name + t.text} className="rounded-2xl border border-white/10 bg-white/5 p-7">
                <p className="text-amber-400">★★★★★</p>
                <p className="mt-4 leading-7 text-blue-100/80">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-5 font-bold text-amber-300">{t.name}</p>
                <p className="text-sm text-blue-100/50">{t.exam}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* DEMO */}
      {c.demo.enabled && (
        <section id="demo" className="relative overflow-hidden px-6 py-24 md:px-14">
          <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-500/15 blur-[110px]" />
          <div className="relative mx-auto mb-12 max-w-3xl text-center">
            <p className="font-semibold tracking-[4px] text-amber-400">★ FREE DEMO ★</p>
            <h2 className="mt-4 text-4xl font-bold md:text-5xl">{c.demo.days} Din Ki Free Demo Class</h2>
            <p className="mt-4 text-blue-100/70">{c.demo.note}</p>
          </div>

          <div className="relative mx-auto mb-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {[
              { t: "Register Karein", d: "WhatsApp, call ya neeche ka form bharke apna naam likhwayein." },
              { t: `${c.demo.days} Din Demo Class`, d: `${c.demo.days} din baithiye, padhai ka tareeka aur teachers khud dekhiye.` },
              { t: "Phir Faisla Lijiye", d: "Achha lage tabhi admission lein. Koi dabav nahi." },
            ].map((s, i) => (
              <div key={s.t} className="rounded-2xl border border-white/10 bg-white/5 p-7 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-xl font-black text-[#0a1a3a]">
                  {i + 1}
                </div>
                <h3 className="mt-4 text-xl font-bold text-amber-300">{s.t}</h3>
                <p className="mt-3 leading-7 text-blue-100/70">{s.d}</p>
              </div>
            ))}
          </div>

          <div className="relative">
            <DemoForm c={c} wa={wa} />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section id="faq" className="bg-[#0a1a3a] px-6 py-24 md:px-14">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="font-semibold tracking-[4px] text-amber-400">★ SAWAAL-JAWAAB ★</p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">Aksar Pooche Jaane Wale Sawaal</h2>
        </div>
        <div className="mx-auto max-w-3xl space-y-4">
          {c.faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border border-white/10 bg-white/5 p-5 open:border-amber-400"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-amber-300">
                {item.q}
                <span className="ml-4 text-xl transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 leading-7 text-blue-100/70">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 py-24 md:px-14">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="font-semibold tracking-[4px] text-amber-400">★ SAMPARK KAREIN ★</p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">Hamse Milein</h2>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <div className="space-y-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-bold tracking-widest text-amber-400">📍 ADDRESS</p>
              <p className="mt-2 text-lg leading-8">{c.address}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-bold tracking-widest text-amber-400">📞 MOBILE / WHATSAPP</p>
              <p className="mt-2 text-2xl font-extrabold">+91 {shown}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`tel:+${num}`}
                  className="rounded-full bg-amber-400 px-6 py-3 font-bold text-[#0a1a3a] transition hover:bg-amber-300"
                >
                  📞 Call Karein
                </a>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-green-500 px-6 py-3 font-bold text-white transition hover:bg-green-400"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.mapQuery)}`}
              target="_blank"
              rel="noreferrer"
              className="block rounded-2xl border border-amber-400/40 bg-amber-400/10 p-5 text-center font-bold text-amber-300 transition hover:bg-amber-400 hover:text-[#0a1a3a]"
            >
              🗺️ Google Maps Par Dekhein →
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&output=embed`}
              className="h-full min-h-[360px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#050d1c] px-6 py-10 text-center">
        <p className="text-xl font-extrabold">{c.name}</p>
        <p className="mt-2 text-sm text-blue-100/60">{c.address}</p>
        <p className="mt-1 text-sm text-blue-100/60">Mobile: +91 {shown}</p>
        <p className="mt-6 text-xs text-blue-100/40">© 2026 {c.name}. All Rights Reserved.</p>
      </footer>

      {/* FLOATING BUTTONS */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a
          href={`tel:+${num}`}
          aria-label="Call Now"
          title="Call Now"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-2xl text-white shadow-xl transition hover:scale-110"
        >
          ☎
        </a>
        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp Chat"
          title="WhatsApp Chat"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-2xl text-white shadow-xl transition hover:scale-110"
        >
          ✆
        </a>
      </div>
    </main>
  );
}