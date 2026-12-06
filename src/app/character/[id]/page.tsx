import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cache } from "react";
import { EpisodeList } from "@/components/episode-list";
import { StatusBadge } from "@/components/status-badge";
import { getCharacter } from "@/lib/api";
import { parseId } from "@/lib/params";

type Params = Promise<{ id: string }>;

const loadCharacter = cache(async (segment: string) => {
  const id = parseId(segment);
  return id ? getCharacter(id) : null;
});

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const character = await loadCharacter((await params).id);
  return character ? { title: character.name } : {};
}

export default async function CharacterPage({ params }: { params: Params }) {
  const character = await loadCharacter((await params).id);
  if (!character) notFound();

  const facts = [
    { label: "Gender", value: character.gender },
    { label: "Type", value: character.type || "None" },
    { label: "Last known location", value: character.location.name },
    { label: "First seen in", value: character.origin.name },
  ];

  return (
    <div className="grid gap-8 md:grid-cols-[300px_1fr]">
      <section className="space-y-4">
        <Image
          src={character.image}
          alt={character.name}
          width={300}
          height={300}
          priority
          className="w-full rounded-lg border border-line"
        />
        <div>
          <h1 className="text-3xl font-bold">{character.name}</h1>
          <StatusBadge status={character.status} species={character.species} />
        </div>
        <dl className="space-y-3">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Featured in {character.episode.length} episodes</h2>
        <EpisodeList episodes={character.episode} />
      </section>
    </div>
  );
}
