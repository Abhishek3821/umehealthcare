import Link from "next/link";

const bill = [
  ["Surgeon and anaesthetist fees", "Ask whether both are inside the quoted figure."],
  ["Room and theatre", "The room category can change the total."],
  ["Implants and special devices", "Ask for the make, and what a replacement would cost."],
  ["Tests, medicines and dressings", "Before and after the operation."],
  ["Follow-up visits", "Ask how many are included, and for how long."],
];

const cover = [
  ["Cosmetic surgery", "Usually not covered"],
  ["Piles and fistula surgery", "Often covered, sometimes only after a waiting period"],
];

/** The bill drawn as a bill: every line a patient should see, with the amounts left for the hospital to fill. */
export function CostGuide() {
  return (
    <div className="wrap grid items-start gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
      <div className="lg:sticky lg:top-28">
        <h2>What goes into the bill</h2>
        <p className="mt-6 max-w-md text-lg">The price depends on the hospital, the method and your health, so ask for it in writing.</p>
        <h3 className="mt-10 mb-3">Will insurance pay?</h3>
        <dl className="max-w-md">
          {cover.map(([what, answer]) => (
            <div key={what} className="border-t border-white/20 py-4">
              <dt className="text-sage">{what}</dt>
              <dd className="mt-1 text-xl leading-snug font-medium">{answer}</dd>
            </div>
          ))}
        </dl>
        <p className="max-w-md text-sage">Confirm with your insurer before you book.</p>
        <Link href="/contact" className="btn btn-solid mt-8">Patient enquiry</Link>
      </div>

      <div className="drop-shadow-2xl">
        <div className="receipt bg-white px-5 pt-7 pb-10 text-night sm:px-10 sm:pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-night pb-4">
            <p className="text-2xl font-medium tracking-tight">Hospital estimate</p>
            <p className="text-base text-quiet">Sample, to show what to ask for</p>
          </div>
          <dl>
            {bill.map(([item, note]) => (
              <div key={item} className="grid grid-cols-[1fr_auto] items-end gap-x-6 border-b border-dashed border-line py-5">
                <dt className="text-lg font-medium">{item}</dt>
                <dd className="row-span-2 self-center text-xl whitespace-nowrap text-quiet">₹<span aria-hidden className="ml-2 inline-block w-16 border-b-2 border-line sm:w-28" /><span className="sr-only"> amount to be filled in by the hospital</span></dd>
                <dd className="mt-1 text-base text-quiet">{note}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 bg-porcelain px-5 py-4">
            <p className="text-xl font-medium">Total</p>
            <p className="text-lg font-medium text-leaf">Get it in writing</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const checks = [
  ["Who will operate?", "Ask for the surgeon's name, specialist qualification and medical council registration."],
  ["What happens in an emergency?", "Ask whether the hospital has intensive care, or where you would be moved."],
  ["What does the bill include?", "Ask for a written estimate covering the room, anaesthesia, tests, medicines and follow-up visits."],
  ["Who do I call afterwards?", "Ask for a number that is answered at night and on holidays."],
];

export function HospitalQuestions() {
  return (
    <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {checks.map(([question, why]) => (
        <li key={question} className="border-t border-night pt-5">
          <h3>{question}</h3>
          <p className="mt-3 text-quiet">{why}</p>
        </li>
      ))}
    </ul>
  );
}
