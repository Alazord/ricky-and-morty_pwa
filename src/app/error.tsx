"use client";

import { EmptyState } from "@/components/empty-state";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <EmptyState title="Something went wrong">
      <p>The Rick and Morty API could not be reached.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded-md bg-portal px-4 py-2 font-medium text-ink hover:bg-portal-dark hover:text-gray-100"
      >
        Try again
      </button>
    </EmptyState>
  );
}
