const faqs = [
  ["Is UME Healthcare a hospital?", "No. We take your enquiry and connect you with a hospital. The hospital's doctors examine you, advise you and carry out any treatment."],
  ["Do I have to choose a hospital?", "No. Leave that field empty and tell us your city."],
  ["Can I enquire for someone in my family?", "Yes. Enter the patient's name and a phone number we can reach."],
  ["Does an enquiry mean I have agreed to surgery?", "No. You decide only after a doctor has examined you and explained the options and risks."],
  ["What should I keep ready for the consultation?", "Bring earlier reports and scans, a list of your medicines and allergies, and the questions you want answered."],
  ["What if it is an emergency?", "Do not use the enquiry form. Go to the nearest hospital, or call 112."],
];

/** Opening one question closes the one before it. */
export function Faqs() {
  return faqs.map(([q, a], i) => (
    <details key={q} name="faq" open={i === 0} className="faq border-b border-line">
      <summary><h3>{q}</h3></summary>
      <p className="max-w-2xl px-4 pb-6 text-lg text-quiet sm:px-5">{a}</p>
    </details>
  ));
}
