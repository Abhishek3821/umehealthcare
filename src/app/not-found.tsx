import Link from "next/link";
import { Spot } from "@/components/art/Spot";
import { PageHead } from "@/components/Sections";

export default function NotFound() {
  return (
    <PageHead title="We couldn't find that page" art={<Spot name="question" className="w-full" />}>
      <p>The link may be old or mistyped.</p>
      <Link href="/procedures" className="btn btn-solid mt-6 text-lg">See surgeries</Link>
    </PageHead>
  );
}
