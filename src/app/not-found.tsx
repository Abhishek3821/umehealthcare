import Link from "next/link";
import { PageHead } from "@/components/Hero";

export default function NotFound() {
  return (
    <PageHead title="We couldn't find that page">
      <p>The link may be old or mistyped.</p>
      <Link href="/procedures" className="btn btn-solid mt-6">See surgeries</Link>
    </PageHead>
  );
}
