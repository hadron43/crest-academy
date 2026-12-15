"use client";

import { useState } from "react";
import { trackLead, waLink } from "@/lib/whatsapp";
import { branches } from "@/lib/site";
import { WhatsAppIcon, CheckIcon } from "./icons";

const CLASSES = ["Class 9", "Class 10", "Class 11", "Class 12", "12th pass / Dropper"];
const GOALS = ["School / Boards", "JEE", "NEET", "Foundation / Olympiad"];
const SUBJECTS = ["Physics", "Chemistry", "Maths", "Biology"];
const TIMINGS = ["Morning", "Afternoon", "Evening", "Weekends"];
const BRANCHES = branches.map((b) => b.name);

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`rounded-full border px-3.5 py-2 text-sm font-medium transition-all ${
        selected
          ? "border-plum-600 bg-plum-600 text-white shadow-md shadow-plum-600/25"
          : "border-plum-200 bg-white text-plum-800 hover:border-plum-400"
      }`}
    >
      {children}
    </button>
  );
}

function Label({ step, children }: { step: number; children: React.ReactNode }) {
  return (
    <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
      <span className="grid size-5 place-items-center rounded-full bg-plum-100 text-[11px] font-bold text-plum-700">
        {step}
      </span>
      {children}
    </p>
  );
}

/**
 * Qualifying enquiry form. Instead of a vague "Hi", the academy receives a structured
 * WhatsApp message with class, goal, subjects and timing — a high-quality lead.
 */
export function LeadForm({ id = "enquire" }: { id?: string }) {
  const [who, setWho] = useState<"Parent" | "Student">("Parent");
  const [name, setName] = useState("");
  const [cls, setCls] = useState("");
  const [goal, setGoal] = useState("");
  const [subjects, setSubjects] = useState<string[]>([]);
  const [timing, setTiming] = useState("");
  const [branch, setBranch] = useState("");
  const [area, setArea] = useState("");
  const [touched, setTouched] = useState(false);

  const missing = !name.trim() || !cls || !goal;

  const toggleSubject = (s: string) =>
    setSubjects((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  function buildMessage() {
    const lines = [
      `Hi Crest Academy! I'd like to book a *free demo class*.`,
      ``,
      `• I am the: ${who}`,
      `• Student's name: ${name.trim()}`,
      `• Class: ${cls}`,
      `• Goal: ${goal}`,
      `• Subjects: ${subjects.length ? subjects.join(", ") : "Need guidance"}`,
    ];
    if (branch) lines.push(`• Preferred branch: ${branch}`);
    if (timing) lines.push(`• Preferred timing: ${timing}`);
    if (area.trim()) lines.push(`• School / area: ${area.trim()}`);
    lines.push(``, `Please share batch timings and fees.`);
    return lines.join("\n");
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (missing) return;
    trackLead("enquiry_form", { class: cls, goal, subjects: subjects.join("|"), who, branch });
    window.open(waLink(buildMessage()), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      className="relative rounded-3xl bg-white p-5 shadow-2xl shadow-plum-900/20 ring-1 ring-plum-100 sm:p-7"
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-xl font-bold text-ink sm:text-2xl">Book a free demo class</p>
          <p className="mt-1 text-sm text-ink/60">Takes 20 seconds · We reply on WhatsApp</p>
        </div>
        <span className="shrink-0 rounded-full bg-rose-crest/10 px-3 py-1 text-xs font-bold text-rose-crest">
          FREE
        </span>
      </div>

      <div className="space-y-5">
        <div className="flex rounded-full bg-plum-50 p-1 text-sm font-semibold">
          {(["Parent", "Student"] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWho(w)}
              aria-pressed={who === w}
              className={`flex-1 rounded-full py-2 transition ${
                who === w ? "bg-white text-plum-700 shadow" : "text-ink/50"
              }`}
            >
              I&apos;m a {w.toLowerCase()}
            </button>
          ))}
        </div>

        <div>
          <Label step={1}>Student&apos;s name</Label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Riya Sharma"
            autoComplete="name"
            className={`w-full rounded-xl border bg-plum-50/40 px-4 py-3 text-base outline-none transition focus:border-plum-500 focus:bg-white focus:ring-4 focus:ring-plum-500/10 ${
              touched && !name.trim() ? "border-rose-crest" : "border-plum-200"
            }`}
          />
        </div>

        <div>
          <Label step={2}>Class</Label>
          <div className="flex flex-wrap gap-2">
            {CLASSES.map((c) => (
              <Chip key={c} selected={cls === c} onClick={() => setCls(c)}>
                {c}
              </Chip>
            ))}
          </div>
          {touched && !cls && <p className="mt-1.5 text-xs text-rose-crest">Please pick a class</p>}
        </div>

        <div>
          <Label step={3}>Preparing for</Label>
          <div className="flex flex-wrap gap-2">
            {GOALS.map((g) => (
              <Chip key={g} selected={goal === g} onClick={() => setGoal(g)}>
                {g}
              </Chip>
            ))}
          </div>
          {touched && !goal && <p className="mt-1.5 text-xs text-rose-crest">Please pick a goal</p>}
        </div>

        <div>
          <Label step={4}>
            Subjects <span className="font-normal text-ink/50">(pick any)</span>
          </Label>
          <div className="flex flex-wrap gap-2">
            {SUBJECTS.map((s) => (
              <Chip key={s} selected={subjects.includes(s)} onClick={() => toggleSubject(s)}>
                {subjects.includes(s) && <CheckIcon className="-ml-1 mr-1 inline size-3.5" />}
                {s}
              </Chip>
            ))}
          </div>
        </div>

        <details className="group">
          <summary className="cursor-pointer list-none text-sm font-semibold text-plum-600 hover:text-plum-800">
            <span className="group-open:hidden">+ Add branch, timing & school (optional)</span>
            <span className="hidden group-open:inline">− Optional details</span>
          </summary>
          <div className="mt-4 space-y-4">
            <div>
              <p className="mb-2 text-sm font-semibold">Preferred branch</p>
              <div className="flex flex-wrap gap-2">
                {BRANCHES.map((b) => (
                  <Chip key={b} selected={branch === b} onClick={() => setBranch(branch === b ? "" : b)}>
                    {b}
                  </Chip>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold">Preferred batch timing</p>
              <div className="flex flex-wrap gap-2">
                {TIMINGS.map((t) => (
                  <Chip key={t} selected={timing === t} onClick={() => setTiming(timing === t ? "" : t)}>
                    {t}
                  </Chip>
                ))}
              </div>
            </div>
            <input
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="School or area (e.g. DPS RK Puram, Munirka)"
              className="w-full rounded-xl border border-plum-200 bg-plum-50/40 px-4 py-3 text-base outline-none transition focus:border-plum-500 focus:bg-white focus:ring-4 focus:ring-plum-500/10"
            />
          </div>
        </details>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-wa px-6 py-4 text-base font-bold text-white shadow-lg shadow-wa/30 transition hover:bg-wa-dark active:scale-[0.99]"
        >
          <WhatsAppIcon className="size-6" />
          Send on WhatsApp
        </button>
        <p className="text-center text-xs text-ink/50">
          Opens WhatsApp with your details filled in. No spam, ever.
        </p>
      </div>
    </form>
  );
}
