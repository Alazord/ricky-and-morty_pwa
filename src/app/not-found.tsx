import Link from "next/link";
import { EmptyState } from "@/components/empty-state";

export default function NotFound() {
  return (
    <EmptyState title="Not found">
      <p>That character or episode does not exist in this dimension.</p>
      <Link href="/characters" className="mt-4 inline-block text-portal underline">
        Back to characters
      </Link>
    </EmptyState>
  );
}
