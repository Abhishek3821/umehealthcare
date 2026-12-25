"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { todayInIndia } from "@/lib/enquiry";
import { procedures } from "@/lib/procedures";

const rows = procedures.filter((p) => p.glance);
const noChange = () => () => {};
const DAY = 86_400_000;
const format = (time: number, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", ...options }).format(time);
const long = (time: number) => format(time, { weekday: "short", day: "numeric", month: "short" });

/** Pick a surgery and a date, and the typical time off is marked on a calendar. */
export function LeavePlanner() {
  const [slug, setSlug] = useState("breast-reduction");
  const [picked, setPicked] = useState("");
  // Empty on the server, so the prerendered page never carries a stale date.
  const today = useSyncExternalStore(noChange, todayInIndia, () => "");
  const date = picked || today;

  const p = rows.find((r) => r.slug === slug)!;
  const { anaesthesia, healing, days } = p.glance!;
  const surgery = date ? Date.parse(`${date}T00:00:00Z`) : 0;
  // Four weeks, starting on the Monday of the surgery week.
  const monday = surgery - ((new Date(surgery).getUTCDay() + 6) % 7) * DAY;

  const kind = (offset: number) => {
    if (offset === 0) return "bg-thread text-night font-semibold";
    if (offset < 0) return "text-quiet/50";
    if (!days) return "bg-porcelain";
    if (offset < days[0]) return "bg-leaf text-white";
    if (offset < days[1]) return "bg-[#d6d0f5]";
    return "bg-porcelain";
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[5fr_7fr] lg:gap-8">
      <fieldset className="grid grid-cols-2 content-start gap-2 lg:grid-cols-1">
        <legend className="sr-only">Surgery</legend>
        {rows.map((r) => (
          <label key={r.slug} className="flex cursor-pointer flex-col justify-center gap-0.5 rounded-sm border border-line bg-white px-3 py-3 transition-colors lg:px-4 hover:border-leaf has-checked:border-leaf has-checked:bg-leaf has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-leaf">
            <input type="radio" name="leave-surgery" value={r.slug} checked={slug === r.slug} onChange={() => setSlug(r.slug)} className="sr-only" />
            <span className="leading-snug font-medium lg:text-lg">{r.name}</span>
            <span className="hidden text-base opacity-75 sm:block">{r.glance!.backToWork}</span>
          </label>
        ))}
      </fieldset>

      <div className="panel flex flex-col p-5 sm:p-8">
        <label className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="font-medium">If surgery is on</span>
          <input type="date" className="field w-auto" value={date} min={today} onChange={(e) => setPicked(e.target.value)} />
        </label>

        <div aria-live="polite" className="mt-6 min-h-[6.5rem]">
          {!surgery ? <p className="text-quiet">Choose a date to see your calendar.</p> : days ? (
            <>
              <p className="text-quiet">{days[0] === days[1] ? "You could be back around" : "You could be back between"}</p>
              <p className="mt-1 text-3xl leading-tight font-medium tracking-tight text-leaf sm:text-4xl">
                {long(surgery + days[0] * DAY)}{days[0] !== days[1] && <> and {long(surgery + days[1] * DAY)}</>}
              </p>
            </>
          ) : (
            <p className="text-2xl leading-snug font-medium">Time off for {p.name.toLowerCase()} depends on how much is done. Ask your surgeon.</p>
          )}
        </div>

        {surgery > 0 && (
          <div aria-hidden className="mt-4 grid grid-cols-7 gap-1 text-center text-base">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d} className="pb-1 text-quiet">{d}</span>)}
            {Array.from({ length: 28 }, (_, i) => {
              const time = monday + i * DAY;
              const offset = (time - surgery) / DAY;
              return (
                <span key={i} className={`grid h-11 place-content-center rounded-sm leading-none transition-colors duration-300 ${kind(offset)}`} style={{ transitionDelay: `${Math.max(offset, 0) * 18}ms` }}>
                  {new Date(time).getUTCDate()}
                </span>
              );
            })}
          </div>
        )}

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-base text-quiet">
          {[["bg-thread", "Surgery"], ["bg-leaf", "Away from work"], ["bg-[#d6d0f5]", "May also need"]].map(([colour, label]) => (
            <li key={label} className="flex items-center gap-2"><span aria-hidden className={`size-3.5 ${colour}`} />{label}</li>
          ))}
        </ul>

        <dl className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
          <div><dt className="text-base text-quiet">While you heal</dt><dd className="font-medium">{healing}</dd></div>
          <div><dt className="text-base text-quiet">Anaesthesia</dt><dd className="font-medium">{anaesthesia}</dd></div>
        </dl>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href={`/contact?surgery=${p.slug}`} className="btn btn-solid">Ask about {p.name.toLowerCase()}</Link>
          <Link href={`/procedures/${p.slug}`} className="link">Read the full page</Link>
        </div>
        <p className="mt-5 text-base text-quiet">Typical figures for planning, from the day of surgery. Your surgeon gives yours after examining you.</p>
      </div>
    </div>
  );
}
