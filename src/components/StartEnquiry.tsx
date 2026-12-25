import { procedures } from "@/lib/procedures";

/** The first two answers, asked on the opening screen. The full form picks them up. */
export function StartEnquiry() {
  return (
    <form action="/contact" className="grid gap-3 sm:grid-cols-[1.3fr_1fr_auto] sm:items-end">
      <label className="grid gap-1">
        <span className="text-base font-medium">Surgery</span>
        <select name="surgery" className="field" defaultValue="">
          <option value="">Choose, or leave open</option>
          {procedures.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
        </select>
      </label>
      <label className="grid gap-1">
        <span className="text-base font-medium">City</span>
        <input name="city" className="field" autoComplete="address-level2" maxLength={100} />
      </label>
      <button className="btn btn-solid min-h-[3.2rem]">Start enquiry</button>
    </form>
  );
}
