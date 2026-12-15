import Image, { type StaticImageData } from "next/image";
import {
  site,
  branches,
  branchNames,
  programs,
  faculty,
  reviews,
  faqs,
  achievers,
  videoTestimonials,
  type Faculty as FacultyMember,
  type Program,
} from "@/lib/site";
import { programMessage, telLink } from "@/lib/whatsapp";
import { LeadForm } from "./LeadForm";
import { WaButton } from "./WaButton";
import { Logo } from "./Logo";
import {
  ArrowIcon,
  CheckIcon,
  ClockIcon,
  GoogleG,
  PhoneIcon,
  PinIcon,
  StarIcon,
  Stars,
} from "./icons";

// Real Crest Academy photos
import liveClass from "@/assets/photos/live-class.jpg";
import batchPhoto from "@/assets/photos/batch-photo.jpg";
import bookshelf from "@/assets/photos/bookshelf.jpg";
import entrance from "@/assets/photos/entrance.jpg";
import classroomFront from "@/assets/photos/classroom-front.jpg";
import classroomBack from "@/assets/photos/classroom-back.jpg";
import reception from "@/assets/photos/reception.jpg";
import facultyAbhimanyu from "@/assets/photos/faculty-abhimanyu.jpg";
import facultyNeeraj from "@/assets/photos/faculty-neeraj.jpg";
import facultyMishra from "@/assets/photos/faculty-mishra.jpg";
// Stock photos (replace with real ones when available)
import studentsWriting from "@/assets/photos/students-writing.jpg";
import examFocus from "@/assets/photos/exam-focus.jpg";
import studentReading from "@/assets/photos/student-reading.jpg";
import physicsBoard from "@/assets/photos/physics-board.jpg";
import biologyMicroscope from "@/assets/photos/biology-microscope.jpg";

const facultyPhotos: Record<FacultyMember["photo"], StaticImageData> = {
  abhimanyu: facultyAbhimanyu,
  neeraj: facultyNeeraj,
  mishra: facultyMishra,
};

const programImages: Record<Program["image"], StaticImageData> = {
  foundation: studentReading,
  senior: studentsWriting,
  neet: biologyMicroscope,
  jee: physicsBoard,
};

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
        light ? "text-rose-200" : "text-rose-crest"
      }`}
    >
      <span className={`h-px w-6 ${light ? "bg-rose-200" : "bg-rose-crest"}`} />
      {children}
    </p>
  );
}

function H2({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2
      className={`font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl ${
        light ? "text-white" : "text-ink"
      }`}
    >
      {children}
    </h2>
  );
}

/* ───────────────────────── HERO ───────────────────────── */

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-plum-900">
      <Image
        src={liveClass}
        alt="Abhimanyu Sir teaching a full Physics class at Crest Academy, Munirka"
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="object-cover object-[center_30%]"
      />
      {/* Darken only where the text sits: top-to-bottom on mobile, left-to-right on desktop. */}
      <div className="absolute inset-0 bg-gradient-to-b from-plum-900/75 via-plum-900/60 to-plum-900/90 lg:bg-gradient-to-r lg:from-plum-900/90 lg:via-plum-900/55 lg:to-plum-900/25" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-28 sm:px-6 sm:pt-36 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-24">
        <div className="flex flex-col justify-center">
          <a
            href={site.reviewsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-6 inline-flex w-fit items-center gap-3 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 text-sm text-white ring-1 ring-white/15 backdrop-blur transition hover:bg-white/15"
          >
            <span className="grid size-7 place-items-center rounded-full bg-white">
              <GoogleG className="size-4" />
            </span>
            <span className="font-bold">{site.rating.value.toFixed(1)}</span>
            <Stars className="size-3.5 text-amber-400" />
            <span className="text-white/70">{site.rating.count} Google reviews</span>
          </a>

          <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Science that{" "}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10 bg-gradient-to-r from-rose-300 via-rose-crest to-plum-400 bg-clip-text text-transparent">
                finally clicks.
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 [text-shadow:0_1px_12px_rgb(0_0_0/0.35)] sm:text-xl">
            Physics, Chemistry, Maths &amp; Biology coaching at <strong className="text-white">two branches in Munirka &amp; Vasant Kunj</strong>, New Delhi,{" "}
            for Class 9–12, CBSE Boards, JEE &amp; NEET. Physics is taught by an <strong className="text-white">IIT Delhi alumnus</strong> with 10+ years of experience.
          </p>

          <ul className="mt-8 grid max-w-xl gap-3 text-[15px] text-white/90 sm:grid-cols-2">
            {[
              "11 students scored 95 in Physics (CBSE boards)",
              "Test after every chapter",
              "Personal doubt clearing",
              `2 branches: ${branchNames}`,
            ].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-wa/20 text-wa">
                  <CheckIcon className="size-3" />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-10 hidden flex-wrap items-center gap-4 lg:flex">
            <div className="flex -space-x-3">
              {["DK", "AJ", "JB", "SR"].map((i, idx) => (
                <span
                  key={i}
                  className={`grid size-10 place-items-center rounded-full text-xs font-bold text-white ring-2 ring-plum-900 ${
                    ["bg-rose-crest", "bg-sky-crest", "bg-plum-500", "bg-amber-500"][idx]
                  }`}
                >
                  {i}
                </span>
              ))}
            </div>
            <p className="text-sm text-white/70">
              <span className="font-semibold text-white">254 of 259</span> reviewers gave us 5 stars
            </p>
          </div>
        </div>

        <div className="lg:pl-4">
          <LeadForm id="enquire" />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── TRUST STRIP ───────────────────────── */

export function TrustStrip() {
  const items = [
    "5.0★ on Google",
    "259 student reviews",
    "IIT Delhi alumnus faculty",
    "95/100 in CBSE Physics",
    "Physics · Chemistry · Maths · Biology",
    "Class 9 · 10 · 11 · 12",
    "CBSE Boards",
    "JEE Main & Advanced",
    "NEET",
    "Chapter-wise tests",
    "2 branches: Munirka & Vasant Kunj",
  ];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-plum-100 bg-white py-5">
      <div className="flex w-max animate-marquee gap-10">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-lg font-semibold text-plum-800/80">
            {t}
            <StarIcon className="size-3.5 text-rose-crest" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── PROGRAMS ───────────────────────── */

export function Programs() {
  return (
    <section id="programs" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <Eyebrow>Programs</Eyebrow>
          <H2>The right batch for every stage</H2>
        </div>
        <p className="max-w-md text-lg text-ink/60">
          Tell us your class and goal on WhatsApp — we&apos;ll suggest the right batch and send timings &amp; fees.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {programs.map((p) => (
          <article
            key={p.id}
            className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-plum-100 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-plum-900/10"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={programImages[p.image]}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum-900/70 to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-plum-700">
                {p.classes}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-2xl font-bold">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/60">{p.blurb}</p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-plum-500" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <WaButton
                  source={`program_${p.id}`}
                  message={programMessage(p.title, p.classes)}
                  variant="outline"
                  className="w-full !py-3 text-sm"
                >
                  Get timings &amp; fees
                </WaButton>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── METHOD ───────────────────────── */

export function Method() {
  const steps = [
    {
      n: "01",
      t: "Concept first",
      d: "Every topic starts from the basics, explained with real-life examples until it genuinely makes sense.",
    },
    {
      n: "02",
      t: "NCERT, thoroughly",
      d: "Complete NCERT coverage so school exams and boards are never a worry.",
    },
    {
      n: "03",
      t: "JEE & NEET-level practice",
      d: "Then we push further — competitive-level numericals and questions in every chapter.",
    },
    {
      n: "04",
      t: "Test, review, repeat",
      d: "A test after every chapter, timely assignments, and patient one-on-one doubt clearing.",
    },
  ];
  return (
    <section className="relative overflow-hidden bg-plum-900 py-20 text-white sm:py-28">
      <div className="grain absolute inset-0" />
      <div className="absolute right-0 top-1/3 size-96 rounded-full bg-rose-crest/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <Eyebrow light>How we teach</Eyebrow>
          <H2 light>From “I fear Physics” to “I love Physics”.</H2>
          <p className="mt-5 max-w-lg text-lg text-plum-100/70">
            That&apos;s not our line — it&apos;s what our students keep writing in their reviews. Here&apos;s the method behind it.
          </p>

          <ol className="mt-10 space-y-6">
            {steps.map((s) => (
              <li key={s.n} className="flex gap-5">
                <span className="font-display text-3xl font-extrabold text-rose-crest/80">{s.n}</span>
                <div>
                  <h3 className="font-display text-xl font-bold">{s.t}</h3>
                  <p className="mt-1 text-plum-100/70">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl">
            <Image src={batchPhoto} alt="Abhimanyu Sir with a Class 12 batch at Crest Academy" fill placeholder="blur" sizes="(min-width:1024px) 45vw, 100vw" className="object-cover object-[center_35%]" />
            <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-plum-700">
              Abhimanyu Sir with his Class 12 batch
            </span>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-3xl">
            <Image src={bookshelf} alt="Shelf of Physics and JEE reference books at Crest Academy" fill placeholder="blur" sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
            <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-3 text-ink shadow-xl">
              <p className="text-xs font-semibold text-ink/60">HC Verma to Irodov</p>
              <p className="font-display text-lg font-bold leading-tight">Curated notes</p>
            </div>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-3xl">
            <Image src={examFocus} alt="Student writing a chapter test" fill placeholder="blur" sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
            <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-3 text-ink shadow-xl">
              <p className="text-xs font-semibold text-ink/60">After every chapter</p>
              <p className="font-display text-lg font-bold leading-tight">Test + analysis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FACULTY ───────────────────────── */

export function Faculty() {
  return (
    <section id="faculty" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <Eyebrow>Faculty</Eyebrow>
        <H2>Meet the teachers</H2>
        <p className="mt-4 text-lg text-ink/60">
          36+ years of combined teaching experience. Out of 259 Google reviews, “physics teacher” comes up 81 times.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {faculty.map((f, i) => (
          <article
            key={f.name}
            className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-plum-100 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-plum-900/10"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-plum-50">
              <Image
                src={facultyPhotos[f.photo]}
                alt={`${f.name}, ${f.subject} faculty at Crest Academy`}
                fill
                placeholder="blur"
                sizes="(min-width:768px) 33vw, 100vw"
                className="object-cover object-top transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum-900/85 via-plum-900/10 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-widest text-rose-crest">
                {f.subject}
              </span>
              {i === 0 && (
                <span className="absolute right-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-ink">
                  IIT Delhi
                </span>
              )}
              <div className="absolute inset-x-5 bottom-5 text-white">
                <h3 className="font-display text-2xl font-bold">{f.name}</h3>
                <p className="text-sm text-white/80">{f.credential}</p>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-plum-700 px-3 py-1 text-xs font-bold text-white">
                  {f.experience} teaching
                </span>
                {f.tags.map((t) => (
                  <span key={t} className="rounded-full bg-plum-50 px-3 py-1 text-xs font-semibold text-plum-700">
                    {t}
                  </span>
                ))}
              </div>
              {f.quote && (
                <figure className="mt-5 border-l-2 border-rose-crest/40 pl-4">
                  <blockquote className="text-[15px] italic leading-relaxed text-ink/70">“{f.quote}”</blockquote>
                  {f.quoteBy && <figcaption className="mt-2 text-xs font-semibold text-ink/50">— {f.quoteBy}</figcaption>}
                </figure>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── RESULTS ───────────────────────── */

function AchieverList({ list }: { list: typeof achievers.physics }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((a) => (
        <li key={a.name + a.score} className="flex items-center gap-4 rounded-2xl bg-white/5 p-3 pr-4 ring-1 ring-white/10">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 font-display text-xl font-extrabold text-ink">
            {a.score}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-semibold text-white">{a.name}</span>
            <span className="block truncate text-xs text-plum-100/60">{a.school}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Results() {
  return (
    <section id="results" className="relative overflow-hidden bg-plum-900 py-20 text-white sm:py-28">
      <div className="grain absolute inset-0" />
      <div className="absolute -left-32 top-10 size-96 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
            <Eyebrow light>Results</Eyebrow>
            <H2 light>Our achievers</H2>
            <p className="mt-4 text-lg text-plum-100/70">
              Students from DPS, Modern School, Convent of Jesus &amp; Mary, KV and more. CBSE board marks, out of 100.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="rounded-2xl bg-white/10 px-5 py-4 ring-1 ring-white/15">
              <p className="font-display text-4xl font-extrabold text-amber-300">11</p>
              <p className="text-sm text-plum-100/70">scored 95 in Physics</p>
            </div>
            <div className="rounded-2xl bg-white/10 px-5 py-4 ring-1 ring-white/15">
              <p className="font-display text-4xl font-extrabold text-amber-300">3</p>
              <p className="text-sm text-plum-100/70">scored 94+ in Chemistry</p>
            </div>
          </div>
        </div>

        <h3 className="mb-4 font-display text-xl font-bold">Physics</h3>
        <AchieverList list={achievers.physics} />
        <h3 className="mb-4 mt-10 font-display text-xl font-bold">Chemistry</h3>
        <AchieverList list={achievers.chemistry} />

        <div className="mt-12 flex flex-col items-start gap-4 rounded-3xl bg-white/10 p-6 ring-1 ring-white/15 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl font-bold">Your name could be on next year&apos;s list.</p>
          <WaButton source="results" message="Hi Crest Academy! I saw your results. I'd like to book a free demo class. My class is: ">
            Book a free demo
          </WaButton>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── INSIDE CREST (gallery) ───────────────────────── */

export function Inside() {
  const shots: { src: StaticImageData; alt: string; label: string; className?: string }[] = [
    { src: liveClass, alt: "A full Physics class in session", label: "A Physics class in session", className: "sm:row-span-2" },
    { src: classroomFront, alt: "Classroom with whiteboard and benches", label: "Our classrooms" },
    { src: classroomBack, alt: "Classroom benches facing the entrance", label: "Ready for the next batch" },
    { src: reception, alt: "Reception area with notice board", label: "Reception" },
    { src: entrance, alt: "Crest Academy entrance and signboard in Munirka", label: "Our entrance, D-211" },
  ];
  return (
    <section id="inside" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <Eyebrow>Inside Crest</Eyebrow>
          <H2>See where you&apos;ll study</H2>
        </div>
        <p className="max-w-md text-lg text-ink/60">
          Real photos of our centre at Baba Gangnath Market, Munirka. Drop by any day to see a class.
        </p>
      </div>
      <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:auto-rows-[220px] sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:auto-rows-[260px]">
        {shots.map((s) => (
          <figure
            key={s.label}
            className={`relative aspect-[4/5] w-[75vw] shrink-0 snap-center overflow-hidden rounded-3xl sm:aspect-auto sm:w-auto ${s.className ?? ""}`}
          >
            <Image src={s.src} alt={s.alt} fill placeholder="blur" sizes="(min-width:640px) 33vw, 75vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <figcaption className="absolute bottom-4 left-4 font-semibold text-white">{s.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── REVIEWS ───────────────────────── */

export function Reviews() {
  return (
    <section id="reviews" className="bg-plum-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow>Reviews</Eyebrow>
            <H2>
              Rated <span className="text-plum-600">5.0</span> by 259 students
            </H2>
          </div>
          <a
            href={site.reviewsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl bg-white p-4 pr-6 ring-1 ring-plum-100 transition hover:shadow-lg"
          >
            <GoogleG className="size-10" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl font-bold">5.0</span>
                <Stars />
              </div>
              <p className="flex items-center gap-1 text-sm text-ink/60">
                Read all reviews on Google <ArrowIcon className="size-3.5" />
              </p>
            </div>
          </a>
        </div>

        <h3 className="mb-5 font-display text-xl font-bold">Hear it from our students</h3>
        <div className="-mx-4 mb-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {videoTestimonials.map((v) => (
            <figure
              key={v.file}
              className="flex w-[78vw] shrink-0 snap-center flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-plum-100 sm:w-auto"
            >
              <div className="relative aspect-[3/4] bg-ink">
                <video
                  className="absolute inset-0 size-full object-cover"
                  src={`/videos/${v.file}.mp4`}
                  poster={`/videos/${v.file}.jpg`}
                  controls
                  playsInline
                  preload="none"
                  aria-label={`Video testimonial from ${v.name}, ${v.school}`}
                />
              </div>
              <figcaption className="flex flex-1 flex-col p-5">
                <blockquote className="text-[15px] font-medium leading-relaxed text-ink/80">“{v.quote}”</blockquote>
                <p className="mt-4 text-sm font-semibold">{v.name}</p>
                <p className="text-xs text-ink/50">
                  {v.school} · {v.detail}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <h3 className="mb-5 font-display text-xl font-bold">From Google reviews</h3>
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {reviews.map((r) => (
            <figure key={r.name} className="break-inside-avoid rounded-3xl bg-white p-6 shadow-sm ring-1 ring-plum-100">
              <div className="mb-3 flex items-center justify-between">
                <Stars />
                <GoogleG className="size-4 opacity-70" />
              </div>
              <blockquote className="text-[15px] leading-relaxed text-ink/80">“{r.text}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-plum-100 text-sm font-bold text-plum-700">
                  {r.name[0]}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{r.name}</span>
                  <span className="block text-xs text-ink/50">{r.tag}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── MID CTA ───────────────────────── */

export function MidCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-plum-700 via-plum-800 to-plum-900 px-6 py-14 text-center sm:px-12 sm:py-20">
        <div className="grain absolute inset-0" />
        <Image src={classroomFront} alt="" fill placeholder="blur" sizes="100vw" className="object-cover opacity-15" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
            Not sure which batch is right?
          </h2>
          <p className="mt-4 text-lg text-plum-100/80">
            Message us your class and target exam. A faculty member will guide you personally — no pressure, no obligation.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <WaButton source="mid_cta" message="Hi Crest Academy! I need help choosing the right batch. My class is: " className="!px-8 !py-4 text-lg">
              Ask on WhatsApp
            </WaButton>
            <a
              href={telLink(site.phones[0])}
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-lg font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/10"
            >
              <PhoneIcon /> Call {site.phones[0]}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-24">
      <div className="mb-10 text-center">
        <Eyebrow>FAQ</Eyebrow>
        <H2>Questions parents ask us</H2>
      </div>
      <div className="divide-y divide-plum-100 rounded-3xl bg-white ring-1 ring-plum-100">
        {faqs.map((f) => (
          <details key={f.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-lg font-semibold">
              {f.q}
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-plum-50 text-plum-600 transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink/70">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── VISIT ───────────────────────── */

export function Visit() {
  return (
    <section id="visit" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
        <div className="flex flex-col">
          <Eyebrow>Visit us</Eyebrow>
          <H2>Two branches in South Delhi</H2>
          <p className="mt-4 text-lg text-ink/60">
            Study at whichever is closer: Munirka or Vasant Kunj. Easy to reach from RK Puram, Vasant Vihar, Ber Sarai,
            Katwaria Sarai, Mahipalpur and JNU.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {branches.map((b) => (
              <div key={b.id} className="flex flex-col rounded-2xl bg-plum-50/60 p-5 ring-1 ring-plum-100">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-plum-600 ring-1 ring-plum-100">
                    <PinIcon className="size-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold leading-tight">{b.name}</p>
                    <p className="text-xs font-semibold uppercase tracking-wider text-rose-crest">{b.tag}</p>
                  </div>
                </div>
                {b.address ? (
                  <>
                    <p className="mt-4 text-sm text-ink/70">{b.address}</p>
                    {b.landmark && <p className="mt-1 text-sm text-plum-600">{b.landmark}</p>}
                  </>
                ) : (
                  <p className="mt-4 text-sm text-ink/70">
                    Message us on WhatsApp for the exact address and batch timings at this branch.
                  </p>
                )}
                <div className="mt-auto pt-4">
                  {b.mapsLink ? (
                    <a
                      href={b.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-plum-700 hover:text-plum-900"
                    >
                      Get directions <ArrowIcon className="size-4" />
                    </a>
                  ) : (
                    <WaButton
                      source={`branch_${b.id}`}
                      message={`Hi Crest Academy! Please share the address and batch timings of your ${b.name} branch.`}
                      variant="outline"
                      className="!px-4 !py-2 text-sm"
                    >
                      Ask for the address
                    </WaButton>
                  )}
                </div>
              </div>
            ))}
          </div>

          <dl className="mt-8 space-y-5">
            <div className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-plum-50 text-plum-600"><ClockIcon /></span>
              <div>
                <dt className="font-semibold">Timings</dt>
                <dd className="text-ink/70">{site.hours}</dd>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-plum-50 text-plum-600"><PhoneIcon /></span>
              <div>
                <dt className="font-semibold">Phone</dt>
                <dd className="flex flex-wrap gap-x-4 text-ink/70">
                  {site.phones.map((p) => (
                    <a key={p} href={telLink(p)} className="hover:text-plum-700">{p}</a>
                  ))}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-auto lg:pt-8">
            <a
              href={site.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-plum-700 px-6 py-3.5 font-semibold text-white transition hover:bg-plum-800"
            >
              <PinIcon className="size-4" /> Directions to Munirka
            </a>
            <WaButton source="visit" message="Hi Crest Academy! I'd like to visit one of your branches (Munirka / Vasant Kunj). When can I come?" variant="outline">
              Plan a visit
            </WaButton>
          </div>
        </div>

        <div className="relative min-h-[320px] overflow-hidden rounded-3xl ring-1 ring-plum-100 sm:min-h-[420px]">
          <iframe
            title="Crest Academy Munirka on Google Maps"
            src={site.mapsEmbed}
            className="absolute inset-0 size-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FINAL CTA ───────────────────────── */

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-plum-900 py-20 sm:py-28">
      <div className="grain absolute inset-0" />
      <div className="absolute -left-40 top-0 size-[30rem] rounded-full bg-rose-crest/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <Eyebrow light>Admissions open</Eyebrow>
          <H2 light>Sit in one class. Then decide.</H2>
          <p className="mt-5 max-w-lg text-lg text-plum-100/75">
            The best way to judge a teacher is to attend their class. Fill in the details and we&apos;ll reserve a free demo
            seat in the right batch for you.
          </p>
          <div className="mt-8 flex items-center gap-4 text-white">
            <Stars className="size-5 text-amber-400" />
            <span className="text-sm text-plum-100/80">5.0 from 259 Google reviews</span>
          </div>
        </div>
        <LeadForm id="enquire-bottom" />
      </div>
    </section>
  );
}

/* ───────────────────────── FOOTER ───────────────────────── */

export function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-14 text-white/70 md:pb-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm">
            Physics, Chemistry, Maths &amp; Biology coaching for Class 9–12, CBSE Boards, JEE &amp; NEET. Two branches in New Delhi: Munirka &amp; Vasant Kunj.
          </p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-white">Contact</p>
          <p className="font-medium text-white/90">Munirka (main centre)</p>
          <p>{site.address.line1}</p>
          <p>{site.address.line2}, {site.address.city} {site.address.pin}</p>
          <p className="mt-2 font-medium text-white/90">Vasant Kunj branch</p>
          <p>{branches[1].address ?? "Address on WhatsApp request"}</p>
          <p className="mt-2">
            {site.phones.map((p, i) => (
              <span key={p}>
                <a href={telLink(p)} className="hover:text-white">{p}</a>
                {i < site.phones.length - 1 && " · "}
              </span>
            ))}
          </p>
          <a href={`mailto:${site.email}`} className="mt-1 block hover:text-white">{site.email}</a>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-white">Explore</p>
          <ul className="grid grid-cols-2 gap-2">
            {["Programs", "Faculty", "Results", "Reviews", "FAQ"].map((l) => (
              <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-white">{l}</a></li>
            ))}
            <li><a href="#visit" className="hover:text-white">Visit us</a></li>
            <li><a href="#enquire" className="hover:text-white">Free demo</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 text-xs text-white/40 sm:px-6">
        © Crest Academy, Munirka &amp; Vasant Kunj. All rights reserved.
      </div>
    </footer>
  );
}
