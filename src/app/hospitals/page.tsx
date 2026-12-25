import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Photo } from "@/components/Photo";
import { HospitalNetwork } from "@/components/Sections";

export const metadata: Metadata = { title: "Hospital network", description: "Hospitals you can choose when you send an enquiry to UME Healthcare." };

const worksheet = [
  ["Who will operate?", "Name, specialist qualification and registration number."],
  ["How often is it done here?", "For your surgery, not surgery in general."],
  ["Who gives the anaesthetic?", "And whether you meet them beforehand."],
  ["Is there intensive care?", "If not, where you would be moved."],
  ["What does the estimate include?", "Room, anaesthesia, tests, medicines, follow-up."],
  ["Who answers at night?", "A number that works after you go home."],
];

const papers = [
  ["Written estimate", "With what is included, and what would cost extra."],
  ["Consent form", "Read it at home before the day, not at the door."],
  ["Discharge summary", "What was done, your medicines and warning signs."],
  ["Bills and reports", "You will need them for insurance and follow-up."],
];

export default function Hospitals() {
  return (
    <>
      <Hero title="A network of hospitals" art={<Photo name="hospitals" alt="The entrance of a modern hospital building" sizes="(min-width: 1024px) 62vw, 100vw" preload />}>
        <p>Name the hospital you prefer in your enquiry, or leave it open and tell us your city.</p>
        <div className="hero-actions"><Link href="/contact" className="btn btn-solid">Patient enquiry</Link></div>
      </Hero>
      <section className="section wrap grid gap-10 lg:grid-cols-[4fr_7fr]">
        <h2>Partner hospitals</h2>
        <HospitalNetwork />
      </section>
      <section className="section bg-porcelain">
        <div className="wrap">
          <h2>Compare hospitals before you choose</h2>
          <p className="mt-4 max-w-xl text-xl text-quiet">Ask each one the same questions and write the answers side by side.</p>
          <div className="panel mt-10 overflow-x-auto shadow-lift">
            <table className="w-full min-w-[46rem] border-collapse text-left">
              <thead className="on-dark bg-night text-white">
                <tr>{["What to ask", "Hospital 1", "Hospital 2", "Hospital 3"].map((h) => <th key={h} scope="col" className="p-5 font-medium">{h}</th>)}</tr>
              </thead>
              <tbody>
                {worksheet.map(([ask, why]) => (
                  <tr key={ask} className="border-t border-line align-top">
                    <th scope="row" className="w-[40%] p-5 font-normal"><span className="block text-lg font-semibold">{ask}</span><span className="block text-base text-quiet">{why}</span></th>
                    {[1, 2, 3].map((n) => <td key={n} className="border-l border-dashed border-line" />)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-base text-quiet">Take a screenshot and fill it in as you go.</p>
        </div>
      </section>
      <section className="section wrap">
        <h2 className="mb-10">Ask for these in writing</h2>
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {papers.map(([paper, why]) => (
            <li key={paper} className="bg-white p-7">
              <span aria-hidden className="mb-6 block h-14 w-11 border-2 border-leaf bg-[repeating-linear-gradient(transparent_0_7px,var(--color-line)_7px_9px)] bg-clip-content p-1.5" />
              <h3>{paper}</h3>
              <p className="mt-2 text-quiet">{why}</p>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="btn btn-solid mt-12">Patient enquiry</Link>
      </section>
    </>
  );
}
