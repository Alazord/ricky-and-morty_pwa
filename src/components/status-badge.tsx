import type { CharacterStatus } from "@/lib/api";

const dotColor: Record<CharacterStatus, string> = {
  Alive: "bg-green-500",
  Dead: "bg-red-500",
  unknown: "bg-gray-400",
};

export function StatusBadge({ status, species }: { status: CharacterStatus; species: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <span className={`size-2.5 rounded-full ${dotColor[status] ?? dotColor.unknown}`} aria-hidden />
      {status} - {species}
    </span>
  );
}
