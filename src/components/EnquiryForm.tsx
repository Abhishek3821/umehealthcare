"use client";

import Link from "next/link";
import { useId, useState, useSyncExternalStore } from "react";
import { requestCallback } from "@/app/actions";
import { enquiryMessage, readEnquiry, todayInIndia, type EnquiryErrors } from "@/lib/enquiry";
import { procedures } from "@/lib/procedures";
import { hospitals, whatsappLink } from "@/lib/site";

const cities = [...new Set(hospitals.map((h) => h.city))].sort();
const noChange = () => () => {};

export function EnquiryForm({ surgery = "" }: { surgery?: string }) {
  const id = useId();
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [sending, setSending] = useState(false);
  // Answers carried over from the opening screen, read after hydration.
  const query = new URLSearchParams(useSyncExternalStore(noChange, () => window.location.search, () => ""));
  const chosen = surgery || (query.get("surgery") ?? "");
  const [typedCity, setCity] = useState<string | null>(null);
  const city = typedCity ?? query.get("city") ?? "";

  const inCity = hospitals.filter((h) => h.city.toLowerCase() === city.trim().toLowerCase());
  const choices = inCity.length ? inCity : hospitals;

  function showErrors(form: HTMLFormElement, found: EnquiryErrors) {
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
    return Boolean(first);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
    const data = new FormData(form);
    const { enquiry, errors: found } = readEnquiry(data);
    setStatus(null);
    if (showErrors(form, found)) return;

    if (via === "whatsapp") {
      const url = whatsappLink(enquiryMessage(enquiry));
      if (!url) return setStatus({ ok: false, text: "WhatsApp enquiries are not open yet: the number still has to be added." });
      window.open(url, "_blank", "noopener");
      return setStatus({ ok: true, text: "WhatsApp has opened with your enquiry. Press send there to reach us." });
    }

    setSending(true);
    try {
      const result = await requestCallback(data);
      if (result.ok) {
        form.reset();
        setCity("");
        setStatus({ ok: true, text: `Callback requested. We will call +91 ${enquiry.phone}.` });
      } else {
        showErrors(form, result.errors ?? {});
        if (result.message) setStatus({ ok: false, text: result.message });
      }
    } catch {
      setStatus({ ok: false, text: "Your request did not go through. Check your connection and try again." });
    } finally {
      setSending(false);
    }
  }

  const props = (name: keyof EnquiryErrors) => ({
    id: `${id}-${name}`, name, className: "field",
    "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });
  const field = (name: keyof EnquiryErrors, label: string, control: React.ReactNode) => (
    <div className="grid content-start gap-1">
      <label htmlFor={`${id}-${name}`} className="font-medium">{label}</label>
      {control}
      {errors[name] && <p id={`${id}-${name}-error`} className="text-base font-medium text-error">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      {field("name", "Patient name", <input {...props("name")} autoComplete="name" maxLength={100} />)}
      {field("phone", "Phone number", (
        <span className="flex">
          <span aria-hidden className="grid place-content-center rounded-l-sm border border-r-0 border-[#85828f] bg-porcelain px-3 font-medium">+91</span>
          <input {...props("phone")} className="field rounded-l-none" type="tel" autoComplete="tel-national" maxLength={20} />
        </span>
      ))}
      {field("surgery", "Surgery needed", (
        <select key={chosen} {...props("surgery")} defaultValue={chosen}>
          <option value="">Choose a surgery</option>
          {procedures.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
        </select>
      ))}
      {field("city", "City", <input {...props("city")} autoComplete="address-level2" list={`${id}-cities`} maxLength={100} value={city} onChange={(e) => setCity(e.target.value)} />)}
      <datalist id={`${id}-cities`}>{cities.map((c) => <option key={c} value={c} />)}</datalist>
      {field("hospital", "Preferred hospital (optional)", hospitals.length ? (
        <select {...props("hospital")}>
          <option value="">No preference</option>
          {choices.map((h) => <option key={h.name + h.city} value={h.name}>{h.name}, {h.city}</option>)}
        </select>
      ) : <input {...props("hospital")} maxLength={100} />)}
      {field("date", "Preferred consultation date (optional)", <input {...props("date")} type="date" onFocus={(e) => { e.target.min = todayInIndia(); }} />)}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="mt-2 grid gap-3 sm:col-span-2 sm:grid-cols-2">
        <button className="btn btn-solid" type="submit" value="callback" disabled={sending}>{sending ? "Sending request" : "Request a callback"}</button>
        <button className="btn btn-line" type="submit" value="whatsapp" disabled={sending}>Enquire on WhatsApp</button>
      </div>
      <p className="text-base text-quiet sm:col-span-2">We use these details to answer your enquiry. <Link className="link" href="/privacy">Privacy</Link></p>
      <p role="status" className={`font-medium sm:col-span-2 ${status ? "" : "hidden"} ${status?.ok ? "text-leaf" : "text-error"}`}>{status?.text}</p>
    </form>
  );
}
