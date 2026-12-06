import type { Metadata } from "next";
import { EmptyState } from "@/components/empty-state";

export const metadata: Metadata = { title: "Offline" };

export default function OfflinePage() {
  return (
    <EmptyState title="You are offline">
      <p>This page has not been saved yet. Pages you visited before still work offline.</p>
    </EmptyState>
  );
}
