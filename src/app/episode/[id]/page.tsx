import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { CharacterGrid } from "@/components/character-grid";
import { getEpisode } from "@/lib/api";
import { parseEpisodeCode, parseId } from "@/lib/params";

type Params = Promise<{ id: string }>;

const loadEpisode = cache(async (segment: string) => {
  const id = parseId(segment);
  return id ? getEpisode(id) : null;
});

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const episode = await loadEpisode((await params).id);
  return episode ? { title: `${episode.episode}: ${episode.name}` } : {};
}

export default async function EpisodePage({ params }: { params: Params }) {
  const episode = await loadEpisode((await params).id);
  if (!episode) notFound();

  const code = parseEpisodeCode(episode.episode);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="font-mono text-portal">{episode.episode}</p>
        <h1 className="text-3xl font-bold">{episode.name}</h1>
        <p className="text-muted">
          {code ? `Season ${code.season}, episode ${code.episode}. ` : null}
          Aired {episode.air_date}.
        </p>
      </header>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">{episode.characters.length} characters</h2>
        <CharacterGrid characters={episode.characters} />
      </section>
    </div>
  );
}
