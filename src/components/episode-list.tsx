import Link from "next/link";
import type { EpisodeSummary } from "@/lib/api";

export function EpisodeList({ episodes }: { episodes: EpisodeSummary[] }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-panel">
      {episodes.map((episode) => (
        <li key={episode.id}>
          <Link
            href={`/episode/${episode.id}`}
            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3 hover:bg-line/50"
          >
            <span>
              <span className="mr-2 font-mono text-sm text-portal">{episode.episode}</span>
              {episode.name}
            </span>
            <span className="text-sm text-muted">{episode.air_date}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
