import { Photo } from "./Photo";

const steps = [
  { photo: "step-enquiry", alt: "A man filling in an enquiry on a phone", title: "You send an enquiry", body: "Tell us the surgery, your city, and the hospital and date you prefer." },
  { photo: "step-call", alt: "A coordinator wearing a headset at a desk", title: "We contact you", body: "We call you back, or continue on WhatsApp, to understand what you need." },
  { photo: "step-exam", alt: "A doctor examining a patient", title: "A hospital doctor examines you", body: "The doctor tells you what is possible, what it involves, and when surgery is not the answer." },
  { photo: "step-decide", alt: "A patient and a family member talking over papers", title: "You decide", body: "Take your time. Ask about risks, recovery and cost before you agree to anything." },
];

/** Four steps climbing left to right, joined by a line that fills as you scroll. For ink backgrounds. */
export function Steps({ heading: H = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <ol className="steps grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="lg:mt-[calc(var(--i)*3rem)]" style={{ "--i": i } as React.CSSProperties}>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-11 flex-none place-items-center rounded-sm bg-thread text-xl font-semibold text-night">{i + 1}</span>
            <span aria-hidden className="step-line"><span /></span>
          </div>
          <div className="group relative aspect-4/3 overflow-hidden lg:aspect-3/4">
            <Photo name={s.photo} alt={s.alt} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night via-night/70 to-transparent p-5 pt-20">
              <H className="text-2xl leading-tight font-medium">{s.title}</H>
            </div>
          </div>
          <p className="mt-4 text-sage">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
